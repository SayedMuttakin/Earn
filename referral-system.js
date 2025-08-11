// Referral System Handler
// This script should be included in registration and admin approval processes

class ReferralSystem {
    constructor() {
        this.bonusStructure = [30, 5, 3, 2, 2, 1, 1, 1, 1, 1]; // Bonus for each level
    }

    // Process referral bonus when a user is approved
    async processReferralBonus(newUserId, referralCode) {
        if (!referralCode) return;

        try {
            // Find the referrer by referral code
            const referralCodeSnapshot = await firebase.database().ref('referralCodes/' + referralCode).once('value');
            if (!referralCodeSnapshot.exists()) {
                console.log('Invalid referral code:', referralCode);
                return;
            }

            const referrerId = referralCodeSnapshot.val();
            
            // Get referrer's data
            const referrerSnapshot = await firebase.database().ref('users/' + referrerId).once('value');
            if (!referrerSnapshot.exists()) {
                console.log('Referrer not found:', referrerId);
                return;
            }

            const referrerData = referrerSnapshot.val();
            
            // Process multi-level referral bonuses
            await this.processMultiLevelBonus(referrerId, referrerData, newUserId, 0);
            
            console.log('Referral bonuses processed successfully for user:', newUserId);
        } catch (error) {
            console.error('Error processing referral bonus:', error);
        }
    }

    // Process multi-level bonus recursively
    async processMultiLevelBonus(currentUserId, currentUserData, newUserId, level) {
        if (level >= 10 || !currentUserData) return;

        const bonusAmount = this.bonusStructure[level];
        
        try {
            // Add bonus to user's balance
            const currentBalance = currentUserData.balance || 0;
            const newBalance = currentBalance + bonusAmount;
            
            await firebase.database().ref('users/' + currentUserId).update({
                balance: newBalance
            });

            // Record the referral earning
            const earningId = firebase.database().ref('referralEarnings/' + currentUserId).push().key;
            await firebase.database().ref('referralEarnings/' + currentUserId + '/' + earningId).set({
                referredUserId: newUserId,
                amount: bonusAmount,
                level: level,
                timestamp: firebase.database.ServerValue.TIMESTAMP,
                date: new Date().toISOString()
            });

            // Add to history
            const historyId = firebase.database().ref('history').push().key;
            await firebase.database().ref('history/' + historyId).set({
                userId: currentUserId,
                type: 'referral_bonus',
                amount: bonusAmount,
                description: `Level ${level + 1} referral bonus from user registration`,
                timestamp: firebase.database.ServerValue.TIMESTAMP,
                date: new Date().toISOString()
            });

            console.log(`Level ${level + 1} bonus of ৳${bonusAmount} given to user ${currentUserId}`);

            // Find the next level referrer
            if (currentUserData.referral) {
                const nextReferralCodeSnapshot = await firebase.database().ref('referralCodes/' + currentUserData.referral).once('value');
                if (nextReferralCodeSnapshot.exists()) {
                    const nextReferrerId = nextReferralCodeSnapshot.val();
                    const nextReferrerSnapshot = await firebase.database().ref('users/' + nextReferrerId).once('value');
                    if (nextReferrerSnapshot.exists()) {
                        await this.processMultiLevelBonus(nextReferrerId, nextReferrerSnapshot.val(), newUserId, level + 1);
                    }
                }
            }
        } catch (error) {
            console.error(`Error processing level ${level + 1} bonus:`, error);
        }
    }

    // Get referral statistics for a user
    async getReferralStats(userId) {
        try {
            const earningsSnapshot = await firebase.database().ref('referralEarnings/' + userId).once('value');
            const earnings = earningsSnapshot.val();
            
            let totalReferrals = 0;
            let totalEarnings = 0;
            const levelCounts = Array(10).fill(0);

            if (earnings) {
                Object.values(earnings).forEach(earning => {
                    if (earning.level !== undefined && earning.level < 10) {
                        levelCounts[earning.level]++;
                        totalReferrals++;
                        totalEarnings += earning.amount || 0;
                    }
                });
            }

            return {
                totalReferrals,
                totalEarnings,
                levelCounts
            };
        } catch (error) {
            console.error('Error getting referral stats:', error);
            return {
                totalReferrals: 0,
                totalEarnings: 0,
                levelCounts: Array(10).fill(0)
            };
        }
    }
}

// Global instance
window.referralSystem = new ReferralSystem();

// Function to be called when approving a user
window.approveUserWithReferralBonus = async function(userId) {
    try {
        // Get user data
        const userSnapshot = await firebase.database().ref('users/' + userId).once('value');
        const userData = userSnapshot.val();
        
        if (!userData) {
            throw new Error('User not found');
        }

        // Update user status to active
        await firebase.database().ref('users/' + userId).update({
            status: 'active',
            approvedAt: firebase.database.ServerValue.TIMESTAMP
        });

        // Process referral bonus if user was referred
        if (userData.referral) {
            await window.referralSystem.processReferralBonus(userId, userData.referral);
        }

        console.log('User approved and referral bonuses processed:', userId);
        return true;
    } catch (error) {
        console.error('Error approving user:', error);
        throw error;
    }
};