-- Владелец: цукаты от поставщика Каро. Цена поставщика 40 ₾/кг (4000 тетри), наценка 25 % по указанию владельца: 50 ₾/кг (5000 тетри).
-- Весовой товар: минимум 200 г, шаг 100 г. Строка копируется от существующего сухофрукта Каро (akhalkalaki--raisins_dried):
-- если его нет (пустая база), вставки не будет, ошибки не будет.
-- Additive: одна строка товара.
INSERT INTO products(id,vendor_id,names,category,art,profile,price,stock,cost,active,reserved,version)
SELECT 'akhalkalaki--candied_fruit_loose',vendor_id,'{"ru":"Цукаты","hy":"Կանդիտացված պտուղներ","ka":"კანდირებული ხილი"}',category,'candied-fruit',
  '{"mode":"WEIGHED","policy_version":1,"minimum_g":200,"order_step_g":100,"tolerance_bps":1000,"tolerance_cap_g":200}',
  5000,0,4000,1,0,0
FROM products WHERE id='akhalkalaki--raisins_dried' AND vendor_id='akhalkalaki-karo'
ON CONFLICT(id) DO NOTHING;
