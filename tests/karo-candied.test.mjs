import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {LocalD1} from '../tools/sqlite.mjs';
import {migrate} from '../tools/migrate.mjs';
import {seed} from '../tools/seed.mjs';
import {priceBasket} from '../src/commerce.mjs';

// Цукаты Каро: поставщик 40 ₾/кг, наценка 25 % (указание владельца) → 50 ₾/кг; минимум 200 г, шаг 100 г.
const P='akhalkalaki--candied_fruit_loose';

test('candied fruit from Karo: 52 GEL per kg, minimum 200 g, 100 g steps', async()=>{
  const DB=new LocalD1();
  try{
    migrate(DB);
    await seed(DB,{karo:true});
    DB.exec(fs.readFileSync(new URL('../migrations/0103_karo_candied_fruit.sql',import.meta.url),'utf8'));
    const row=DB.sqlite.prepare("SELECT vendor_id,price,cost,profile,category FROM products WHERE id=?").get(P);
    assert.ok(row,'product exists');
    assert.equal(row.vendor_id,'akhalkalaki-karo');
    assert.equal(row.price,5000);
    assert.equal(row.cost,4000);
    const pr=JSON.parse(row.profile);
    assert.equal(pr.minimum_g,200);
    assert.equal(pr.order_step_g,100);
    const b=await priceBasket(DB,{city_id:'akhalkalaki',items:[{product_id:P,selection:{grams:300}}]});
    assert.equal(b.estimate_minor,1500,'300 g = 15.00 GEL');
    await assert.rejects(priceBasket(DB,{city_id:'akhalkalaki',items:[{product_id:P,selection:{grams:150}}]}));
    await assert.rejects(priceBasket(DB,{city_id:'akhalkalaki',items:[{product_id:P,selection:{grams:250}}]}));
  }finally{DB.close()}
});
