import {test,expect} from '@playwright/test';
test('canonical icons load consistently in desktop, dock and title bar and fall back on load failure',async({page})=>{
 await page.goto('/gourios');const desktop=page.locator('.desktop-icon[aria-label="Profile.app"] .os-app-icon img');const dock=page.locator('.dock-icon[aria-label="Open Profile"] .os-app-icon img');await expect(desktop).toBeVisible();await expect(dock).toHaveAttribute('src',await desktop.getAttribute('src') as string);await page.getByRole('button',{name:'Profile.app',exact:true}).click();const profile=page.getByRole('region',{name:'Profile application'});await expect(profile).toBeVisible();await expect(profile.locator('.os-window-grip img')).toHaveAttribute('src',await desktop.getAttribute('src') as string);await profile.getByRole('button',{name:'Minimise Profile',exact:true}).click();await expect(profile).toBeHidden();await page.getByRole('button',{name:'Switch to Profile',exact:true}).click();await expect(profile).toBeVisible();
 await page.route('**/assets/gourios/icons/career-*.webp',r=>r.abort());await page.reload();const career=page.locator('.desktop-icon[aria-label="Career.app"] .os-app-icon');await expect(career.locator('svg')).toBeVisible();
});

test('Room Map quick access returns to the existing World map',async({page})=>{
 await page.goto('/gourios');await page.locator('.premium-quick').getByRole('button',{name:'Room Map'}).click();await expect(page.locator('.room-map')).toBeVisible();await expect(page.locator('.room-map')).toContainText('Meet Gouri');
});
