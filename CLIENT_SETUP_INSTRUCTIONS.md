# 🚀 Op.io - Client Setup Instructions

## 📞 Contact Information Setup

### 1. Update Help Page Contact Details

**File:** `help.html`

**What to Replace:**
- `01XXXXXXXXX` → Your real phone number (e.g., `01712345678`)
- `8801XXXXXXXXX` → Your real phone number with country code (e.g., `8801712345678`)

**Where to Find:**
1. **WhatsApp Link:** Line ~290
   ```html
   <a href="https://wa.me/8801XXXXXXXXX" class="contact-btn whatsapp-btn" target="_blank">
   ```
   Replace with: `https://wa.me/8801712345678`

2. **Phone Call Link:** Line ~295
   ```html
   <a href="tel:+8801XXXXXXXXX" class="contact-btn call-btn">
   ```
   Replace with: `tel:+8801712345678`

3. **Telegram Link:** Line ~300
   ```html
   <a href="https://t.me/+8801XXXXXXXXX" class="contact-btn telegram-btn" target="_blank">
   ```
   Replace with: `https://t.me/+8801712345678`

4. **Display Number:** Line ~305
   ```html
   <strong>Admin Number:</strong> 01XXXXXXXXX<br>
   ```
   Replace with: `01712345678`

5. **JavaScript Copy Function:** Line ~430
   ```javascript
   navigator.clipboard.writeText('01XXXXXXXXX')
   ```
   Replace with: `navigator.clipboard.writeText('01712345678')`

### 2. Update Social Media Links

**File:** `help.html`

**Replace these demo links with your real ones:**

1. **WhatsApp Group:** Line ~320
   ```html
   <a href="https://chat.whatsapp.com/yourgroup" class="quick-link" target="_blank">
   ```
   Replace with: `https://chat.whatsapp.com/YOUR_ACTUAL_GROUP_INVITE_LINK`

2. **Telegram Group:** Line ~325
   ```html
   <a href="https://t.me/yourtelegram" class="quick-link" target="_blank">
   ```
   Replace with: `https://t.me/your_actual_telegram_group`

3. **Facebook Page:** Line ~330
   ```html
   <a href="https://facebook.com/yourpage" class="quick-link" target="_blank">
   ```
   Replace with: `https://facebook.com/your_actual_page`

4. **YouTube Channel:** Line ~335
   ```html
   <a href="https://youtube.com/yourchannel" class="quick-link" target="_blank">
   ```
   Replace with: `https://youtube.com/your_actual_channel`

## 🔧 How to Edit:

1. **Using Text Editor:**
   - Open `help.html` in any text editor (Notepad++, VS Code, etc.)
   - Use Ctrl+F to find the demo text
   - Replace with your real information

2. **Using Find & Replace:**
   - Find: `01XXXXXXXXX`
   - Replace: `01712345678` (your actual number)
   - Find: `8801XXXXXXXXX`
   - Replace: `8801712345678` (your actual number with country code)

## ✅ Quick Checklist:

- [ ] Updated WhatsApp number in link
- [ ] Updated phone number in call link  
- [ ] Updated Telegram number in link
- [ ] Updated display number in info box
- [ ] Updated JavaScript copy function number
- [ ] Updated WhatsApp group link
- [ ] Updated Telegram group link
- [ ] Updated Facebook page link
- [ ] Updated YouTube channel link

## 📝 Example:

**Before:**
```html
<a href="https://wa.me/8801XXXXXXXXX" class="contact-btn whatsapp-btn" target="_blank">
```

**After:**
```html
<a href="https://wa.me/8801712345678" class="contact-btn whatsapp-btn" target="_blank">
```

## 🚨 Important Notes:

1. **Phone Number Format:**
   - For WhatsApp/Telegram: Use full international format (8801712345678)
   - For display: Use local format (01712345678)

2. **Test Links:**
   - After updating, test all links to make sure they work
   - WhatsApp links should open WhatsApp chat
   - Phone links should open dialer
   - Social media links should open correct pages

3. **Backup:**
   - Keep a backup of original files before editing
   - Test on mobile devices after changes

---

**Need Help?** Contact the developer if you face any issues during setup.