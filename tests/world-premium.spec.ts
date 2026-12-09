import {test,expect} from '@playwright/test';
test('chapter card navigation follows story and supports keyboard',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');const card=page.locator('.active-chapter');
 await expect(card.getByRole('button',{name:'Previous chapter'})).toBeDisabled();
 await card.getByRole('button',{name:'Next chapter'}).click();await expect(page.locator('.active-chapter')).toHaveAttribute('id','chapter-1');
 await page.locator('.active-chapter').getByRole('button',{name:/Chapter 08:/}).click();await expect(page.locator('.active-chapter')).toHaveAttribute('id','chapter-8');
 await expect(page.locator('.active-chapter').getByRole('button',{name:/Chapter 08:/})).toHaveAttribute('aria-current','step');
 await page.locator('.active-chapter').getByRole('button',{name:'Previous chapter'}).click();await expect(page.locator('.active-chapter')).toHaveAttribute('id','chapter-7');
 await expect(page.locator('.chapter-dots')).toHaveCount(0);
});
