// Navbar Menu Fix
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔧 Navbar fix script loaded');
    
    // Menu toggle functionality
    const menuToggle = document.getElementById('menuToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');

    console.log('📱 Menu elements:', {
        menuToggle: !!menuToggle,
        dropdownMenu: !!dropdownMenu
    });

    if (menuToggle && dropdownMenu) {
        console.log('✅ Menu elements found, adding event listeners');
        
        menuToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('🖱️ Menu toggle clicked');
            
            // Toggle active class
            const isActive = dropdownMenu.classList.contains('active');
            
            if (isActive) {
                dropdownMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                console.log('❌ Menu closed');
            } else {
                dropdownMenu.classList.add('active');
                menuToggle.classList.add('active');
                console.log('✅ Menu opened');
            }
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(event) {
            if (!menuToggle.contains(event.target) && !dropdownMenu.contains(event.target)) {
                dropdownMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                console.log('🔒 Menu closed (outside click)');
            }
        });

        // Close dropdown when pressing escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                dropdownMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                console.log('🔒 Menu closed (escape key)');
            }
        });

        // Close dropdown when clicking on menu items
        const menuItems = dropdownMenu.querySelectorAll('.dropdown-item');
        menuItems.forEach(item => {
            item.addEventListener('click', function() {
                dropdownMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                console.log('🔗 Menu closed (item clicked)');
            });
        });

        console.log('🎯 All event listeners added successfully');
    } else {
        console.error('❌ Menu elements not found!');
        console.log('🔍 Available elements:', {
            menuToggle: document.getElementById('menuToggle'),
            dropdownMenu: document.getElementById('dropdownMenu')
        });
    }
});