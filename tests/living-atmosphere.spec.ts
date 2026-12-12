import {test,expect} from '@playwright/test';

test('optional atmosphere uses draft, apply, cancel and isolated reset',async({page})=>{
 await page.goto('/gourios?app=Settings');
 const app=page.getByRole('region',{name:'Settings application'});
 await app.getByRole('button',{name:'Animations',exact:true}).click();
 const vignette=app.getByRole('switch',{name:'Adaptive vignette'}),light=app.getByRole('switch',{name:'Cursor illumination'});
 await expect(vignette).not.toBeChecked();
 await page.screenshot({path:'artifacts/living-atmosphere/original.png'});
 await app.getByRole('button',{name:'Calm',exact:true}).click();
 await expect(vignette).toBeChecked();
 await page.screenshot({path:'artifacts/living-atmosphere/calm-draft.png'});
 await app.getByRole('button',{name:'Cancel atmosphere changes'}).click();
 await expect(vignette).not.toBeChecked();
 await light.check();
 await page.screenshot({path:'artifacts/living-atmosphere/custom-draft.png'});
 await app.getByRole('button',{name:'Apply atmosphere'}).click();
 await page.reload();
 await app.getByRole('button',{name:'Animations',exact:true}).click();
 await expect(light).toBeChecked();
 await app.getByRole('button',{name:'Restore original atmosphere'}).click();
 await expect(light).not.toBeChecked();
});
