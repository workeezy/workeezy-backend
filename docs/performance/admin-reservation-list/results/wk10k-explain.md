# wk10k 실행 계획 (EXPLAIN ANALYZE)

앱이 실제로 보낸 SQL을 general log에서 가져와 그대로 실행한 결과다.

## 전체 목록 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4924 rows=20) (actual time=0.0607..0.0994 rows=20 loops=1)
    -> Nested loop inner join  (cost=4924 rows=20) (actual time=0.0488..0.0868 rows=20 loops=1)
        -> Nested loop inner join  (cost=2462 rows=20) (actual time=0.0429..0.0615 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0534 rows=20) (actual time=0.0239..0.0316 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=898e-6..913e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00111..0.00113 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6504 rows=1) (actual time=12..12 rows=1 loops=1)
    -> Nested loop inner join  (cost=5521 rows=9839) (actual time=0.0997..11.7 rows=10000 loops=1)
        -> Nested loop inner join  (cost=2077 rows=9839) (actual time=0.0949..6.4 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0205..0.0283 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77.1 rows=656) (actual time=0.0364..0.386 rows=667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=428e-6..444e-6 rows=1 loops=10000)
```

## 전체 목록 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4924 rows=21) (actual time=0.0383..0.0817 rows=21 loops=1)
    -> Nested loop inner join  (cost=4924 rows=21) (actual time=0.0377..0.0803 rows=21 loops=1)
        -> Nested loop inner join  (cost=2462 rows=21) (actual time=0.0322..0.0536 rows=21 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0562 rows=21) (actual time=0.0235..0.0323 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=858e-6..875e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00112..0.00114 rows=1 loops=21)
```

## 전체 목록 / 첫(1쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4924 rows=20) (actual time=0.0399..0.0787 rows=20 loops=1)
    -> Nested loop inner join  (cost=4924 rows=20) (actual time=0.0394..0.0774 rows=20 loops=1)
        -> Nested loop inner join  (cost=2462 rows=20) (actual time=0.0341..0.0529 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0534 rows=20) (actual time=0.0245..0.032 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=888e-6..904e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00108..0.00109 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=0.885..0.885 rows=1 loops=1)
```

## 전체 목록 / 중간(251쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 5000,20
```
```
-> Limit/Offset: 20/5000 row(s)  (cost=6192 rows=20) (actual time=5.92..5.94 rows=20 loops=1)
    -> Nested loop inner join  (cost=6192 rows=5020) (actual time=0.0435..5.83 rows=5020 loops=1)
        -> Nested loop inner join  (cost=3230 rows=5020) (actual time=0.0384..3.07 rows=5020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=269 rows=5020) (actual time=0.0282..1.03 rows=5020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=299e-6..315e-6 rows=1 loops=5020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=446e-6..461e-6 rows=1 loops=5020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6504 rows=1) (actual time=11.6..11.6 rows=1 loops=1)
    -> Nested loop inner join  (cost=5521 rows=9839) (actual time=0.0939..11.3 rows=10000 loops=1)
        -> Nested loop inner join  (cost=2077 rows=9839) (actual time=0.0895..6.17 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0185..0.024 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77.1 rows=656) (actual time=0.0365..0.388 rows=667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=407e-6..422e-6 rows=1 loops=10000)
```

## 전체 목록 / 중간(251쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (5001 is null or r1_0.reservation_id<5001) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4432 rows=21) (actual time=0.0358..0.0689 rows=21 loops=1)
    -> Nested loop inner join  (cost=4432 rows=4919) (actual time=0.0352..0.0676 rows=21 loops=1)
        -> Nested loop inner join  (cost=2710 rows=4919) (actual time=0.0312..0.0452 rows=21 loops=1)
            -> Filter: (r1_0.reservation_id < 5001)  (cost=989 rows=4919) (actual time=0.0259..0.0295 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 5001) (reverse)  (cost=989 rows=4919) (actual time=0.0249..0.0276 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=615e-6..629e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=935e-6..951e-6 rows=1 loops=21)
```

## 전체 목록 / 중간(251쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 5000,20
```
```
-> Limit/Offset: 20/5000 row(s)  (cost=6192 rows=20) (actual time=5.71..5.73 rows=20 loops=1)
    -> Nested loop inner join  (cost=6192 rows=5020) (actual time=0.0526..5.63 rows=5020 loops=1)
        -> Nested loop inner join  (cost=3230 rows=5020) (actual time=0.0466..2.97 rows=5020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=269 rows=5020) (actual time=0.0356..1.03 rows=5020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=285e-6..300e-6 rows=1 loops=5020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=427e-6..442e-6 rows=1 loops=5020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=3.68..3.68 rows=1 loops=1)
```

## 전체 목록 / 마지막(500쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 9980,20
```
```
-> Limit/Offset: 20/9980 row(s)  (actual time=20.7..20.7 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 10000 row(s) per chunk  (actual time=20.2..20.5 rows=10000 loops=1)
        -> Stream results  (cost=5521 rows=9839) (actual time=0.094..17.8 rows=10000 loops=1)
            -> Nested loop inner join  (cost=5521 rows=9839) (actual time=0.0829..12.1 rows=10000 loops=1)
                -> Nested loop inner join  (cost=2077 rows=9839) (actual time=0.0781..6.28 rows=10000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0214..0.0275 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77.1 rows=656) (actual time=0.0216..0.391 rows=667 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=465e-6..481e-6 rows=1 loops=10000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6504 rows=1) (actual time=10.6..10.6 rows=1 loops=1)
    -> Nested loop inner join  (cost=5521 rows=9839) (actual time=0.0954..10.4 rows=10000 loops=1)
        -> Nested loop inner join  (cost=2077 rows=9839) (actual time=0.0909..5.6 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0183..0.0227 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77.1 rows=656) (actual time=0.0328..0.351 rows=667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=381e-6..396e-6 rows=1 loops=10000)
```

## 전체 목록 / 마지막(500쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (21 is null or r1_0.reservation_id<21) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=18.3 rows=20) (actual time=0.0276..0.0646 rows=20 loops=1)
    -> Nested loop inner join  (cost=18.3 rows=20) (actual time=0.027..0.0634 rows=20 loops=1)
        -> Nested loop inner join  (cost=11.3 rows=20) (actual time=0.0236..0.0415 rows=20 loops=1)
            -> Filter: (r1_0.reservation_id < 21)  (cost=4.28 rows=20) (actual time=0.0187..0.0266 rows=20 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 21) (reverse)  (cost=4.28 rows=20) (actual time=0.0178..0.0248 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.255 rows=1) (actual time=603e-6..617e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.255 rows=1) (actual time=965e-6..981e-6 rows=1 loops=20)
```

## 전체 목록 / 마지막(500쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 9980,20
```
```
-> Limit/Offset: 20/9980 row(s)  (actual time=21.2..21.2 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 10000 row(s) per chunk  (actual time=20.7..21.1 rows=10000 loops=1)
        -> Stream results  (cost=5521 rows=9839) (actual time=0.18..18 rows=10000 loops=1)
            -> Nested loop inner join  (cost=5521 rows=9839) (actual time=0.164..12.2 rows=10000 loops=1)
                -> Nested loop inner join  (cost=2077 rows=9839) (actual time=0.156..6.32 rows=10000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0594..0.0656 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77.1 rows=656) (actual time=0.0253..0.395 rows=667 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=485e-6..500e-6 rows=1 loops=10000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=1.29..1.29 rows=1 loops=1)
```

## 결제 대기 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=494 rows=2) (actual time=0.038..0.0828 rows=20 loops=1)
    -> Nested loop inner join  (cost=494 rows=2) (actual time=0.0377..0.0817 rows=20 loops=1)
        -> Nested loop inner join  (cost=248 rows=2) (actual time=0.0329..0.0577 rows=20 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1.85 rows=2) (actual time=0.0243..0.0381 rows=20 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=1.85 rows=20) (actual time=0.023..0.0338 rows=34 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=841e-6..855e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00107..0.00109 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=1795 rows=1) (actual time=2.26..2.26 rows=1 loops=1)
    -> Nested loop inner join  (cost=1697 rows=984) (actual time=0.0913..2.24 rows=440 loops=1)
        -> Nested loop inner join  (cost=1353 rows=984) (actual time=0.0865..1.95 rows=440 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1008 rows=984) (actual time=0.076..1.75 rows=440 loops=1)
                -> Table scan on r1_0  (cost=1008 rows=9839) (actual time=0.0565..1.41 rows=10000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=330e-6..346e-6 rows=1 loops=440)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=565e-6..581e-6 rows=1 loops=440)
```

## 결제 대기 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=494 rows=2.1) (actual time=0.0479..0.101 rows=21 loops=1)
    -> Nested loop inner join  (cost=494 rows=2.1) (actual time=0.0474..0.0997 rows=21 loops=1)
        -> Nested loop inner join  (cost=248 rows=2.1) (actual time=0.0422..0.0701 rows=21 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1.94 rows=2.1) (actual time=0.0309..0.0465 rows=21 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=1.94 rows=21) (actual time=0.0292..0.0415 rows=35 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=968e-6..983e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00128..0.0013 rows=1 loops=21)
```

## 결제 대기 / 첫(1쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=494 rows=2) (actual time=0.0391..0.0856 rows=20 loops=1)
    -> Nested loop inner join  (cost=494 rows=2) (actual time=0.0386..0.0844 rows=20 loops=1)
        -> Nested loop inner join  (cost=248 rows=2) (actual time=0.0338..0.0598 rows=20 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1.85 rows=2) (actual time=0.0251..0.0397 rows=20 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=1.85 rows=20) (actual time=0.0235..0.0348 rows=34 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=866e-6..880e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00109..0.00111 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=1107 rows=1) (actual time=1.38..1.38 rows=1 loops=1)
    -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1008 rows=984) (actual time=0.0824..1.36 rows=440 loops=1)
        -> Table scan on r1_0  (cost=1008 rows=9839) (actual time=0.071..0.975 rows=10000 loops=1)
```

## 결제 대기 / 중간(12쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 220,20
```
```
-> Limit/Offset: 20/220 row(s)  (cost=519 rows=0) (actual time=0.423..0.551 rows=20 loops=1)
    -> Nested loop inner join  (cost=519 rows=24) (actual time=0.0521..0.545 rows=240 loops=1)
        -> Nested loop inner join  (cost=271 rows=24) (actual time=0.0462..0.356 rows=240 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=22.3 rows=24) (actual time=0.0354..0.247 rows=240 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=22.3 rows=240) (actual time=0.0336..0.203 rows=909 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=346e-6..361e-6 rows=1 loops=240)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=685e-6..700e-6 rows=1 loops=240)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=1795 rows=1) (actual time=2.3..2.3 rows=1 loops=1)
    -> Nested loop inner join  (cost=1697 rows=984) (actual time=0.097..2.29 rows=440 loops=1)
        -> Nested loop inner join  (cost=1353 rows=984) (actual time=0.0919..1.88 rows=440 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1008 rows=984) (actual time=0.0792..1.69 rows=440 loops=1)
                -> Table scan on r1_0  (cost=1008 rows=9839) (actual time=0.0669..1.39 rows=10000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=317e-6..332e-6 rows=1 loops=440)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=824e-6..839e-6 rows=1 loops=440)
```

## 결제 대기 / 중간(12쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (9635 is null or r1_0.reservation_id<9635) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=1333 rows=21) (actual time=0.0346..0.182 rows=21 loops=1)
    -> Nested loop inner join  (cost=1333 rows=492) (actual time=0.0342..0.181 rows=21 loops=1)
        -> Nested loop inner join  (cost=1161 rows=492) (actual time=0.0297..0.156 rows=21 loops=1)
            -> Filter: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 9635))  (cost=989 rows=492) (actual time=0.0227..0.138 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 9635) (reverse)  (cost=989 rows=4919) (actual time=0.0195..0.117 rows=544 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=709e-6..724e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00103..0.00105 rows=1 loops=21)
```

## 결제 대기 / 중간(12쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 220,20
```
```
-> Limit/Offset: 20/220 row(s)  (cost=519 rows=0) (actual time=0.537..0.682 rows=20 loops=1)
    -> Nested loop inner join  (cost=519 rows=24) (actual time=0.0992..0.675 rows=240 loops=1)
        -> Nested loop inner join  (cost=271 rows=24) (actual time=0.0687..0.398 rows=240 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=22.3 rows=24) (actual time=0.0523..0.283 rows=240 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=22.3 rows=240) (actual time=0.0494..0.238 rows=909 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=374e-6..389e-6 rows=1 loops=240)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00105..0.00106 rows=1 loops=240)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=1107 rows=1) (actual time=1.17..1.17 rows=1 loops=1)
    -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1008 rows=984) (actual time=0.0473..1.15 rows=440 loops=1)
        -> Table scan on r1_0  (cost=1008 rows=9839) (actual time=0.0392..0.855 rows=10000 loops=1)
```

## 결제 대기 / 마지막(22쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 420,20
```
```
-> Limit/Offset: 20/420 row(s)  (cost=542 rows=0) (actual time=2.77..2.99 rows=20 loops=1)
    -> Nested loop inner join  (cost=542 rows=44) (actual time=0.0851..2.97 rows=440 loops=1)
        -> Nested loop inner join  (cost=291 rows=44) (actual time=0.0766..2.55 rows=440 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=40.9 rows=44) (actual time=0.0594..2.35 rows=440 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=40.9 rows=440) (actual time=0.0572..2.03 rows=9913 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=361e-6..376e-6 rows=1 loops=440)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=855e-6..870e-6 rows=1 loops=440)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=1795 rows=1) (actual time=2.27..2.27 rows=1 loops=1)
    -> Nested loop inner join  (cost=1697 rows=984) (actual time=0.127..2.24 rows=440 loops=1)
        -> Nested loop inner join  (cost=1353 rows=984) (actual time=0.12..1.89 rows=440 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1008 rows=984) (actual time=0.103..1.69 rows=440 loops=1)
                -> Table scan on r1_0  (cost=1008 rows=9839) (actual time=0.0901..1.38 rows=10000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=338e-6..353e-6 rows=1 loops=440)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=695e-6..710e-6 rows=1 loops=440)
```

## 결제 대기 / 마지막(22쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (1112 is null or r1_0.reservation_id<1112) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=301 rows=21) (actual time=0.039..0.352 rows=20 loops=1)
    -> Nested loop inner join  (cost=301 rows=111) (actual time=0.0386..0.351 rows=20 loops=1)
        -> Nested loop inner join  (cost=262 rows=111) (actual time=0.0351..0.282 rows=20 loops=1)
            -> Filter: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 1112))  (cost=223 rows=111) (actual time=0.0298..0.266 rows=20 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 1112) (reverse)  (cost=223 rows=1111) (actual time=0.0248..0.226 rows=1111 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.251 rows=1) (actual time=654e-6..670e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.251 rows=1) (actual time=972e-6..990e-6 rows=1 loops=20)
```

## 결제 대기 / 마지막(22쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 420,20
```
```
-> Limit/Offset: 20/420 row(s)  (cost=542 rows=0) (actual time=2.54..2.78 rows=20 loops=1)
    -> Nested loop inner join  (cost=542 rows=44) (actual time=0.0457..2.77 rows=440 loops=1)
        -> Nested loop inner join  (cost=291 rows=44) (actual time=0.0408..2.46 rows=440 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=40.9 rows=44) (actual time=0.0317..2.26 rows=440 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=40.9 rows=440) (actual time=0.0301..1.92 rows=9913 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=338e-6..354e-6 rows=1 loops=440)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=600e-6..616e-6 rows=1 loops=440)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=1107 rows=1) (actual time=1.24..1.24 rows=1 loops=1)
    -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1008 rows=984) (actual time=0.0609..1.23 rows=440 loops=1)
        -> Table scan on r1_0  (cost=1008 rows=9839) (actual time=0.0511..0.914 rows=10000 loops=1)
```

## 흔한 키워드 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4924 rows=20) (actual time=0.0889..0.294 rows=20 loops=1)
    -> Nested loop inner join  (cost=4924 rows=20) (actual time=0.0884..0.293 rows=20 loops=1)
        -> Nested loop inner join  (cost=2462 rows=20) (actual time=0.0621..0.139 rows=88 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0534 rows=20) (actual time=0.044..0.0764 rows=88 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=583e-6..600e-6 rows=1 loops=88)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00166..0.00167 rows=0.227 loops=88)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00135..0.00136 rows=1 loops=88)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6504 rows=1) (actual time=12.8..12.8 rows=1 loops=1)
    -> Nested loop inner join  (cost=5521 rows=9839) (actual time=6.97..12.7 rows=1994 loops=1)
        -> Nested loop inner join  (cost=2077 rows=9839) (actual time=0.104..5.81 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0248..0.0322 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77.1 rows=656) (actual time=0.0333..0.363 rows=667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=617e-6..627e-6 rows=0.199 loops=10000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=396e-6..411e-6 rows=1 loops=10000)
```

## 흔한 키워드 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4924 rows=21) (actual time=0.0466..0.211 rows=21 loops=1)
    -> Nested loop inner join  (cost=4924 rows=21) (actual time=0.0461..0.21 rows=21 loops=1)
        -> Nested loop inner join  (cost=2462 rows=21) (actual time=0.0312..0.104 rows=93 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0562 rows=21) (actual time=0.0225..0.0516 rows=93 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=437e-6..454e-6 rows=1 loops=93)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00106..0.00107 rows=0.226 loops=93)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=770e-6..788e-6 rows=1 loops=93)
```

## 흔한 키워드 / 중간(50쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 980,20
```
```
-> Limit/Offset: 20/980 row(s)  (cost=5132 rows=20) (actual time=6.1..6.2 rows=20 loops=1)
    -> Nested loop inner join  (cost=5132 rows=1000) (actual time=0.0532..6.18 rows=1000 loops=1)
        -> Nested loop inner join  (cost=2572 rows=1000) (actual time=0.0388..2.78 rows=4834 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=12.6 rows=1000) (actual time=0.0298..0.933 rows=4834 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=280e-6..296e-6 rows=1 loops=4834)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=628e-6..638e-6 rows=0.207 loops=4834)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=404e-6..419e-6 rows=1 loops=4834)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6504 rows=1) (actual time=12.4..12.4 rows=1 loops=1)
    -> Nested loop inner join  (cost=5521 rows=9839) (actual time=6.76..12.4 rows=1994 loops=1)
        -> Nested loop inner join  (cost=2077 rows=9839) (actual time=0.103..5.63 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0192..0.0249 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77.1 rows=656) (actual time=0.0322..0.351 rows=667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=603e-6..613e-6 rows=0.199 loops=10000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=387e-6..403e-6 rows=1 loops=10000)
```

## 흔한 키워드 / 중간(50쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (5251 is null or r1_0.reservation_id<5251) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4432 rows=21) (actual time=0.0997..0.273 rows=21 loops=1)
    -> Nested loop inner join  (cost=4432 rows=4919) (actual time=0.0992..0.271 rows=21 loops=1)
        -> Nested loop inner join  (cost=2710 rows=4919) (actual time=0.0548..0.131 rows=93 loops=1)
            -> Filter: (r1_0.reservation_id < 5251)  (cost=989 rows=4919) (actual time=0.0437..0.0728 rows=93 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 5251) (reverse)  (cost=989 rows=4919) (actual time=0.0419..0.0663 rows=93 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=492e-6..510e-6 rows=1 loops=93)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00141..0.00143 rows=0.226 loops=93)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00109..0.0011 rows=1 loops=93)
```

## 흔한 키워드 / 마지막(99쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 1960,20
```
```
-> Limit/Offset: 20/1960 row(s)  (cost=5360 rows=20) (actual time=12.6..12.7 rows=20 loops=1)
    -> Nested loop inner join  (cost=5360 rows=1980) (actual time=0.103..12.6 rows=1980 loops=1)
        -> Nested loop inner join  (cost=2702 rows=1980) (actual time=0.08..5.76 rows=9919 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=44.7 rows=1980) (actual time=0.0639..1.94 rows=9919 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=282e-6..298e-6 rows=1 loops=9919)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=623e-6..633e-6 rows=0.2 loops=9919)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=392e-6..407e-6 rows=1 loops=9919)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6504 rows=1) (actual time=13..13 rows=1 loops=1)
    -> Nested loop inner join  (cost=5521 rows=9839) (actual time=7.11..12.9 rows=1994 loops=1)
        -> Nested loop inner join  (cost=2077 rows=9839) (actual time=0.151..5.97 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0635..0.069 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77.1 rows=656) (actual time=0.0343..0.371 rows=667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=624e-6..633e-6 rows=0.199 loops=10000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=407e-6..422e-6 rows=1 loops=10000)
```

## 흔한 키워드 / 마지막(99쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (184 is null or r1_0.reservation_id<184) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=165 rows=21) (actual time=0.069..0.271 rows=21 loops=1)
    -> Nested loop inner join  (cost=165 rows=183) (actual time=0.0685..0.27 rows=21 loops=1)
        -> Nested loop inner join  (cost=101 rows=183) (actual time=0.0487..0.123 rows=103 loops=1)
            -> Filter: (r1_0.reservation_id < 184)  (cost=37 rows=183) (actual time=0.0399..0.0703 rows=103 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 184) (reverse)  (cost=37 rows=183) (actual time=0.0382..0.0643 rows=103 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.251 rows=1) (actual time=400e-6..415e-6 rows=1 loops=103)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.251 rows=1) (actual time=0.00134..0.00135 rows=0.204 loops=103)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.251 rows=1) (actual time=0.00108..0.0011 rows=1 loops=103)
```

## 희귀 키워드 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4924 rows=20) (actual time=2.81..15.8 rows=3 loops=1)
    -> Nested loop inner join  (cost=4924 rows=20) (actual time=2.81..15.8 rows=3 loops=1)
        -> Nested loop inner join  (cost=2462 rows=20) (actual time=0.0321..7.26 rows=10000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0534 rows=20) (actual time=0.023..2.72 rows=10000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=332e-6..348e-6 rows=1 loops=10000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=799e-6..799e-6 rows=300e-6 loops=10000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=482e-6..498e-6 rows=1 loops=10000)
```

## 희귀 키워드 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4924 rows=21) (actual time=2.82..13.1 rows=3 loops=1)
    -> Nested loop inner join  (cost=4924 rows=21) (actual time=2.82..13.1 rows=3 loops=1)
        -> Nested loop inner join  (cost=2462 rows=21) (actual time=0.0338..6.23 rows=10000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0562 rows=21) (actual time=0.0247..2.35 rows=10000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=287e-6..302e-6 rows=1 loops=10000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=631e-6..631e-6 rows=300e-6 loops=10000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=381e-6..396e-6 rows=1 loops=10000)
```

## 전체 목록 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4791 rows=20) (actual time=0.0454..0.0894 rows=20 loops=1)
    -> Nested loop inner join  (cost=4791 rows=20) (actual time=0.0449..0.0882 rows=20 loops=1)
        -> Nested loop inner join  (cost=2396 rows=20) (actual time=0.0398..0.0608 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0548 rows=20) (actual time=0.0293..0.0383 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=967e-6..981e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00124..0.00126 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6359 rows=1) (actual time=10.9..10.9 rows=1 loops=1)
    -> Nested loop inner join  (cost=5401 rows=9574) (actual time=0.101..10.6 rows=10000 loops=1)
        -> Nested loop inner join  (cost=2050 rows=9574) (actual time=0.0966..5.74 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.02..0.0244 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77 rows=638) (actual time=0.032..0.359 rows=667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=392e-6..406e-6 rows=1 loops=10000)
```

## 전체 목록 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4791 rows=21) (actual time=0.0694..0.127 rows=21 loops=1)
    -> Nested loop inner join  (cost=4791 rows=21) (actual time=0.0689..0.126 rows=21 loops=1)
        -> Nested loop inner join  (cost=2396 rows=21) (actual time=0.0606..0.0846 rows=21 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0578 rows=21) (actual time=0.0432..0.0531 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00129..0.00131 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00182..0.00183 rows=1 loops=21)
```

## 전체 목록 / 첫(1쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4791 rows=20) (actual time=0.0377..0.0769 rows=20 loops=1)
    -> Nested loop inner join  (cost=4791 rows=20) (actual time=0.0371..0.0755 rows=20 loops=1)
        -> Nested loop inner join  (cost=2396 rows=20) (actual time=0.0327..0.0515 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0548 rows=20) (actual time=0.0235..0.0308 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=867e-6..883e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00106..0.00107 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=0.728..0.728 rows=1 loops=1)
```

## 전체 목록 / 중간(251쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 5000,20
```
```
-> Limit/Offset: 20/5000 row(s)  (cost=6067 rows=20) (actual time=5.56..5.58 rows=20 loops=1)
    -> Nested loop inner join  (cost=6067 rows=5020) (actual time=0.0524..5.48 rows=5020 loops=1)
        -> Nested loop inner join  (cost=3171 rows=5020) (actual time=0.0472..2.9 rows=5020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=276 rows=5020) (actual time=0.0366..0.975 rows=5020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=274e-6..289e-6 rows=1 loops=5020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=411e-6..426e-6 rows=1 loops=5020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6359 rows=1) (actual time=10.8..10.8 rows=1 loops=1)
    -> Nested loop inner join  (cost=5401 rows=9574) (actual time=0.0908..10.6 rows=10000 loops=1)
        -> Nested loop inner join  (cost=2050 rows=9574) (actual time=0.0869..5.74 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0198..0.026 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77 rows=638) (actual time=0.0322..0.359 rows=667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=381e-6..396e-6 rows=1 loops=10000)
```

## 전체 목록 / 중간(251쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (5001 is null or r1_0.reservation_id<5001) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4313 rows=21) (actual time=0.0356..0.0682 rows=21 loops=1)
    -> Nested loop inner join  (cost=4313 rows=4787) (actual time=0.0352..0.067 rows=21 loops=1)
        -> Nested loop inner join  (cost=2637 rows=4787) (actual time=0.0318..0.0456 rows=21 loops=1)
            -> Filter: (r1_0.reservation_id < 5001)  (cost=962 rows=4787) (actual time=0.0269..0.0305 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 5001) (reverse)  (cost=962 rows=4787) (actual time=0.0259..0.0285 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=586e-6..601e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=891e-6..907e-6 rows=1 loops=21)
```

## 전체 목록 / 중간(251쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 5000,20
```
```
-> Limit/Offset: 20/5000 row(s)  (cost=6067 rows=20) (actual time=5.44..5.46 rows=20 loops=1)
    -> Nested loop inner join  (cost=6067 rows=5020) (actual time=0.0409..5.37 rows=5020 loops=1)
        -> Nested loop inner join  (cost=3171 rows=5020) (actual time=0.0365..2.83 rows=5020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=276 rows=5020) (actual time=0.0281..0.957 rows=5020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=273e-6..288e-6 rows=1 loops=5020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=399e-6..413e-6 rows=1 loops=5020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=0.769..0.769 rows=1 loops=1)
```

## 전체 목록 / 마지막(500쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 9980,20
```
```
-> Limit/Offset: 20/9980 row(s)  (actual time=21..21 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 10000 row(s) per chunk  (actual time=20.3..20.8 rows=10000 loops=1)
        -> Stream results  (cost=5401 rows=9574) (actual time=0.101..18.1 rows=10000 loops=1)
            -> Nested loop inner join  (cost=5401 rows=9574) (actual time=0.0899..12.3 rows=10000 loops=1)
                -> Nested loop inner join  (cost=2050 rows=9574) (actual time=0.0848..6.33 rows=10000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0244..0.0308 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77 rows=638) (actual time=0.0233..0.397 rows=667 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=495e-6..511e-6 rows=1 loops=10000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6359 rows=1) (actual time=10.9..10.9 rows=1 loops=1)
    -> Nested loop inner join  (cost=5401 rows=9574) (actual time=0.0958..10.6 rows=10000 loops=1)
        -> Nested loop inner join  (cost=2050 rows=9574) (actual time=0.0917..5.75 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.022..0.0272 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77 rows=638) (actual time=0.0324..0.36 rows=667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=385e-6..401e-6 rows=1 loops=10000)
```

## 전체 목록 / 마지막(500쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (21 is null or r1_0.reservation_id<21) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=18.3 rows=20) (actual time=0.0505..0.139 rows=20 loops=1)
    -> Nested loop inner join  (cost=18.3 rows=20) (actual time=0.0497..0.137 rows=20 loops=1)
        -> Nested loop inner join  (cost=11.3 rows=20) (actual time=0.043..0.0758 rows=20 loops=1)
            -> Filter: (r1_0.reservation_id < 21)  (cost=4.28 rows=20) (actual time=0.0334..0.0486 rows=20 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 21) (reverse)  (cost=4.28 rows=20) (actual time=0.0314..0.0446 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.255 rows=1) (actual time=0.00116..0.00118 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.255 rows=1) (actual time=0.00291..0.00293 rows=1 loops=20)
```

## 전체 목록 / 마지막(500쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 9980,20
```
```
-> Limit/Offset: 20/9980 row(s)  (actual time=22.9..22.9 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 10000 row(s) per chunk  (actual time=22.2..22.7 rows=10000 loops=1)
        -> Stream results  (cost=5401 rows=9574) (actual time=0.087..19.6 rows=10000 loops=1)
            -> Nested loop inner join  (cost=5401 rows=9574) (actual time=0.0761..13.5 rows=10000 loops=1)
                -> Nested loop inner join  (cost=2050 rows=9574) (actual time=0.0718..6.9 rows=10000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0191..0.0275 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77 rows=638) (actual time=0.025..0.434 rows=667 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=545e-6..560e-6 rows=1 loops=10000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=0.704..0.704 rows=1 loops=1)
```

## 결제 대기 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=425 rows=20) (actual time=0.108..0.155 rows=20 loops=1)
    -> Nested loop inner join  (cost=425 rows=440) (actual time=0.108..0.153 rows=20 loops=1)
        -> Nested loop inner join  (cost=271 rows=440) (actual time=0.101..0.119 rows=20 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=117 rows=440) (actual time=0.0912..0.0963 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=912e-6..926e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00161..0.00162 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=469 rows=1) (actual time=0.82..0.82 rows=1 loops=1)
    -> Nested loop inner join  (cost=425 rows=440) (actual time=0.0707..0.806 rows=440 loops=1)
        -> Nested loop inner join  (cost=271 rows=440) (actual time=0.0677..0.531 rows=440 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=117 rows=440) (actual time=0.0628..0.365 rows=440 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=278e-6..292e-6 rows=1 loops=440)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=528e-6..542e-6 rows=1 loops=440)
```

## 결제 대기 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=425 rows=21) (actual time=0.0727..0.109 rows=21 loops=1)
    -> Nested loop inner join  (cost=425 rows=440) (actual time=0.0722..0.108 rows=21 loops=1)
        -> Nested loop inner join  (cost=271 rows=440) (actual time=0.0678..0.0826 rows=21 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=117 rows=440) (actual time=0.0615..0.0659 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=623e-6..637e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.0011..0.00111 rows=1 loops=21)
```

## 결제 대기 / 첫(1쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=425 rows=20) (actual time=0.091..0.127 rows=20 loops=1)
    -> Nested loop inner join  (cost=425 rows=440) (actual time=0.0904..0.126 rows=20 loops=1)
        -> Nested loop inner join  (cost=271 rows=440) (actual time=0.0862..0.102 rows=20 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=117 rows=440) (actual time=0.0794..0.084 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=722e-6..739e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00104..0.00106 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=99.9 rows=1) (actual time=0.0832..0.0833 rows=1 loops=1)
    -> Covering index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=55.9 rows=440) (actual time=0.0173..0.071 rows=440 loops=1)
```

## 결제 대기 / 중간(12쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 220,20
```
```
-> Limit/Offset: 20/220 row(s)  (cost=425 rows=20) (actual time=0.517..0.577 rows=20 loops=1)
    -> Nested loop inner join  (cost=425 rows=440) (actual time=0.0733..0.571 rows=240 loops=1)
        -> Nested loop inner join  (cost=271 rows=440) (actual time=0.0686..0.381 rows=240 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=117 rows=440) (actual time=0.062..0.278 rows=240 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=320e-6..335e-6 rows=1 loops=240)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=691e-6..706e-6 rows=1 loops=240)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=469 rows=1) (actual time=0.919..0.919 rows=1 loops=1)
    -> Nested loop inner join  (cost=425 rows=440) (actual time=0.0747..0.904 rows=440 loops=1)
        -> Nested loop inner join  (cost=271 rows=440) (actual time=0.0715..0.588 rows=440 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=117 rows=440) (actual time=0.0665..0.392 rows=440 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=343e-6..358e-6 rows=1 loops=440)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=616e-6..631e-6 rows=1 loops=440)
```

## 결제 대기 / 중간(12쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (9635 is null or r1_0.reservation_id<9635) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=253 rows=21) (actual time=0.103..0.136 rows=21 loops=1)
    -> Nested loop inner join  (cost=253 rows=220) (actual time=0.103..0.135 rows=21 loops=1)
        -> Nested loop inner join  (cost=176 rows=220) (actual time=0.0983..0.112 rows=21 loops=1)
            -> Index range scan on r1_0 using idx_reservation_status_id over (status = 'waiting_payment' AND reservation_id < 9635) (reverse), with index condition: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 9635))  (cost=99.3 rows=220) (actual time=0.0925..0.0965 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=607e-6..622e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=941e-6..957e-6 rows=1 loops=21)
```

## 결제 대기 / 중간(12쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 220,20
```
```
-> Limit/Offset: 20/220 row(s)  (cost=425 rows=20) (actual time=0.679..0.759 rows=20 loops=1)
    -> Nested loop inner join  (cost=425 rows=440) (actual time=0.11..0.752 rows=240 loops=1)
        -> Nested loop inner join  (cost=271 rows=440) (actual time=0.104..0.504 rows=240 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=117 rows=440) (actual time=0.094..0.374 rows=240 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=373e-6..390e-6 rows=1 loops=240)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=922e-6..939e-6 rows=1 loops=240)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=99.9 rows=1) (actual time=0.0895..0.0896 rows=1 loops=1)
    -> Covering index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=55.9 rows=440) (actual time=0.0204..0.0765 rows=440 loops=1)
```

## 결제 대기 / 마지막(22쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 420,20
```
```
-> Limit/Offset: 20/420 row(s)  (cost=425 rows=20) (actual time=0.971..1.02 rows=20 loops=1)
    -> Nested loop inner join  (cost=425 rows=440) (actual time=0.0787..1.02 rows=440 loops=1)
        -> Nested loop inner join  (cost=271 rows=440) (actual time=0.0741..0.675 rows=440 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=117 rows=440) (actual time=0.067..0.497 rows=440 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=301e-6..316e-6 rows=1 loops=440)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=670e-6..685e-6 rows=1 loops=440)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=469 rows=1) (actual time=1.01..1.01 rows=1 loops=1)
    -> Nested loop inner join  (cost=425 rows=440) (actual time=0.0871..0.991 rows=440 loops=1)
        -> Nested loop inner join  (cost=271 rows=440) (actual time=0.0832..0.658 rows=440 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=117 rows=440) (actual time=0.0766..0.469 rows=440 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=324e-6..339e-6 rows=1 loops=440)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=654e-6..669e-6 rows=1 loops=440)
```

## 결제 대기 / 마지막(22쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (1112 is null or r1_0.reservation_id<1112) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=23.3 rows=20) (actual time=0.0409..0.106 rows=20 loops=1)
    -> Nested loop inner join  (cost=23.3 rows=20) (actual time=0.0403..0.105 rows=20 loops=1)
        -> Nested loop inner join  (cost=16.3 rows=20) (actual time=0.0356..0.0772 rows=20 loops=1)
            -> Index range scan on r1_0 using idx_reservation_status_id over (status = 'waiting_payment' AND reservation_id < 1112) (reverse), with index condition: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 1112))  (cost=9.26 rows=20) (actual time=0.029..0.0601 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.255 rows=1) (actual time=676e-6..692e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.255 rows=1) (actual time=0.00122..0.00124 rows=1 loops=20)
```

## 결제 대기 / 마지막(22쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 420,20
```
```
-> Limit/Offset: 20/420 row(s)  (cost=425 rows=20) (actual time=0.846..0.893 rows=20 loops=1)
    -> Nested loop inner join  (cost=425 rows=440) (actual time=0.0623..0.883 rows=440 loops=1)
        -> Nested loop inner join  (cost=271 rows=440) (actual time=0.0582..0.599 rows=440 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=117 rows=440) (actual time=0.0529..0.426 rows=440 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=291e-6..306e-6 rows=1 loops=440)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=545e-6..560e-6 rows=1 loops=440)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=99.9 rows=1) (actual time=0.102..0.102 rows=1 loops=1)
    -> Covering index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=55.9 rows=440) (actual time=0.0273..0.0876 rows=440 loops=1)
```

## 흔한 키워드 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4791 rows=20) (actual time=0.0875..0.28 rows=20 loops=1)
    -> Nested loop inner join  (cost=4791 rows=20) (actual time=0.0869..0.278 rows=20 loops=1)
        -> Nested loop inner join  (cost=2396 rows=20) (actual time=0.0622..0.133 rows=88 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0548 rows=20) (actual time=0.0446..0.0747 rows=88 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=549e-6..564e-6 rows=1 loops=88)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00156..0.00157 rows=0.227 loops=88)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00127..0.00129 rows=1 loops=88)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6359 rows=1) (actual time=12.9..12.9 rows=1 loops=1)
    -> Nested loop inner join  (cost=5401 rows=9574) (actual time=6.77..12.8 rows=1994 loops=1)
        -> Nested loop inner join  (cost=2050 rows=9574) (actual time=0.0848..6.05 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0197..0.0255 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77 rows=638) (actual time=0.0311..0.38 rows=667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=608e-6..618e-6 rows=0.199 loops=10000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=393e-6..408e-6 rows=1 loops=10000)
```

## 흔한 키워드 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4791 rows=21) (actual time=0.0556..0.224 rows=21 loops=1)
    -> Nested loop inner join  (cost=4791 rows=21) (actual time=0.0552..0.223 rows=21 loops=1)
        -> Nested loop inner join  (cost=2396 rows=21) (actual time=0.0385..0.109 rows=93 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0578 rows=21) (actual time=0.0275..0.0563 rows=93 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=452e-6..467e-6 rows=1 loops=93)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00113..0.00114 rows=0.226 loops=93)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=860e-6..875e-6 rows=1 loops=93)
```

## 흔한 키워드 / 중간(50쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 980,20
```
```
-> Limit/Offset: 20/980 row(s)  (cost=5000 rows=20) (actual time=6.25..6.35 rows=20 loops=1)
    -> Nested loop inner join  (cost=5000 rows=1000) (actual time=0.0516..6.33 rows=1000 loops=1)
        -> Nested loop inner join  (cost=2506 rows=1000) (actual time=0.037..2.87 rows=4834 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=13 rows=1000) (actual time=0.0282..0.937 rows=4834 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=290e-6..306e-6 rows=1 loops=4834)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=636e-6..647e-6 rows=0.207 loops=4834)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=407e-6..422e-6 rows=1 loops=4834)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6359 rows=1) (actual time=13.6..13.6 rows=1 loops=1)
    -> Nested loop inner join  (cost=5401 rows=9574) (actual time=6.83..13.5 rows=1994 loops=1)
        -> Nested loop inner join  (cost=2050 rows=9574) (actual time=0.092..6.01 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.022..0.0286 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77 rows=638) (actual time=0.0345..0.377 rows=667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=682e-6..691e-6 rows=0.199 loops=10000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=465e-6..480e-6 rows=1 loops=10000)
```

## 흔한 키워드 / 중간(50쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (5251 is null or r1_0.reservation_id<5251) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4313 rows=21) (actual time=0.0527..0.29 rows=21 loops=1)
    -> Nested loop inner join  (cost=4313 rows=4787) (actual time=0.052..0.288 rows=21 loops=1)
        -> Nested loop inner join  (cost=2637 rows=4787) (actual time=0.0311..0.109 rows=93 loops=1)
            -> Filter: (r1_0.reservation_id < 5251)  (cost=962 rows=4787) (actual time=0.0257..0.0554 rows=93 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 5251) (reverse)  (cost=962 rows=4787) (actual time=0.0246..0.0494 rows=93 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=441e-6..459e-6 rows=1 loops=93)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00183..0.00185 rows=0.226 loops=93)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00151..0.00153 rows=1 loops=93)
```

## 흔한 키워드 / 마지막(99쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 1960,20
```
```
-> Limit/Offset: 20/1960 row(s)  (cost=5229 rows=20) (actual time=13.5..13.6 rows=20 loops=1)
    -> Nested loop inner join  (cost=5229 rows=1980) (actual time=0.0534..13.6 rows=1980 loops=1)
        -> Nested loop inner join  (cost=2637 rows=1980) (actual time=0.0384..6.12 rows=9919 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=46 rows=1980) (actual time=0.029..2 rows=9919 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=304e-6..321e-6 rows=1 loops=9919)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=673e-6..684e-6 rows=0.2 loops=9919)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=428e-6..444e-6 rows=1 loops=9919)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=6359 rows=1) (actual time=14..14 rows=1 loops=1)
    -> Nested loop inner join  (cost=5401 rows=9574) (actual time=7.43..13.9 rows=1994 loops=1)
        -> Nested loop inner join  (cost=2050 rows=9574) (actual time=0.125..6.6 rows=10000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0424..0.0491 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=77 rows=638) (actual time=0.0427..0.414 rows=667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=650e-6..660e-6 rows=0.199 loops=10000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=422e-6..437e-6 rows=1 loops=10000)
```

## 흔한 키워드 / 마지막(99쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (184 is null or r1_0.reservation_id<184) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=165 rows=21) (actual time=0.0405..0.234 rows=21 loops=1)
    -> Nested loop inner join  (cost=165 rows=183) (actual time=0.04..0.232 rows=21 loops=1)
        -> Nested loop inner join  (cost=101 rows=183) (actual time=0.0271..0.0995 rows=103 loops=1)
            -> Filter: (r1_0.reservation_id < 184)  (cost=37 rows=183) (actual time=0.0218..0.0508 rows=103 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 184) (reverse)  (cost=37 rows=183) (actual time=0.0208..0.0452 rows=103 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.251 rows=1) (actual time=361e-6..377e-6 rows=1 loops=103)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.251 rows=1) (actual time=0.00121..0.00122 rows=0.204 loops=103)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.251 rows=1) (actual time=937e-6..952e-6 rows=1 loops=103)
```

## 희귀 키워드 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4791 rows=20) (actual time=2.92..13.5 rows=3 loops=1)
    -> Nested loop inner join  (cost=4791 rows=20) (actual time=2.92..13.5 rows=3 loops=1)
        -> Nested loop inner join  (cost=2396 rows=20) (actual time=0.0321..6.29 rows=10000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0548 rows=20) (actual time=0.0233..2.32 rows=10000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=293e-6..309e-6 rows=1 loops=10000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=668e-6..668e-6 rows=300e-6 loops=10000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=404e-6..419e-6 rows=1 loops=10000)
```

## 희귀 키워드 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4791 rows=21) (actual time=2.82..15.7 rows=3 loops=1)
    -> Nested loop inner join  (cost=4791 rows=21) (actual time=2.82..15.7 rows=3 loops=1)
        -> Nested loop inner join  (cost=2396 rows=21) (actual time=0.0341..6.66 rows=10000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0578 rows=21) (actual time=0.0241..2.67 rows=10000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=296e-6..311e-6 rows=1 loops=10000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=845e-6..845e-6 rows=300e-6 loops=10000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=430e-6..445e-6 rows=1 loops=10000)
```
