# wk30k 실행 계획 (EXPLAIN ANALYZE)

앱이 실제로 보낸 SQL을 general log에서 가져와 그대로 실행한 결과다.

## 전체 목록 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=14941 rows=20) (actual time=0.054..0.0939 rows=20 loops=1)
    -> Nested loop inner join  (cost=14941 rows=20) (actual time=0.0533..0.0924 rows=20 loops=1)
        -> Nested loop inner join  (cost=7471 rows=20) (actual time=0.0472..0.0652 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0497 rows=20) (actual time=0.0226..0.0301 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=853e-6..867e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00122..0.00124 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20857 rows=1) (actual time=35.6..35.6 rows=1 loops=1)
    -> Nested loop inner join  (cost=17657 rows=32008) (actual time=0.182..34.8 rows=30000 loops=1)
        -> Nested loop inner join  (cost=6454 rows=32008) (actual time=0.176..17.6 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0204..0.035 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2134) (actual time=0.107..1.1 rows=2000 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=465e-6..480e-6 rows=1 loops=30000)
```

## 전체 목록 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=14941 rows=21) (actual time=0.0393..0.0817 rows=21 loops=1)
    -> Nested loop inner join  (cost=14941 rows=21) (actual time=0.0387..0.0803 rows=21 loops=1)
        -> Nested loop inner join  (cost=7471 rows=21) (actual time=0.0333..0.0527 rows=21 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0523 rows=21) (actual time=0.024..0.0321 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=829e-6..844e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00117..0.00119 rows=1 loops=21)
```

## 전체 목록 / 첫(1쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=14941 rows=20) (actual time=0.0383..0.0791 rows=20 loops=1)
    -> Nested loop inner join  (cost=14941 rows=20) (actual time=0.0378..0.0778 rows=20 loops=1)
        -> Nested loop inner join  (cost=7471 rows=20) (actual time=0.0325..0.0501 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0497 rows=20) (actual time=0.023..0.0299 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=858e-6..873e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00125..0.00126 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=9.51..9.51 rows=1 loops=1)
```

## 전체 목록 / 중간(751쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 15000,20
```
```
-> Limit/Offset: 20/15000 row(s)  (cost=18732 rows=20) (actual time=17.8..17.9 rows=20 loops=1)
    -> Nested loop inner join  (cost=18732 rows=15020) (actual time=0.0442..17.5 rows=15020 loops=1)
        -> Nested loop inner join  (cost=9762 rows=15020) (actual time=0.0389..9.16 rows=15020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=791 rows=15020) (actual time=0.0294..3.03 rows=15020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=302e-6..318e-6 rows=1 loops=15020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=443e-6..459e-6 rows=1 loops=15020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20857 rows=1) (actual time=33.9..33.9 rows=1 loops=1)
    -> Nested loop inner join  (cost=17657 rows=32008) (actual time=0.164..33.1 rows=30000 loops=1)
        -> Nested loop inner join  (cost=6454 rows=32008) (actual time=0.16..17.3 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0191..0.0308 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2134) (actual time=0.107..1.08 rows=2000 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=419e-6..434e-6 rows=1 loops=30000)
```

## 전체 목록 / 중간(751쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (15001 is null or r1_0.reservation_id<15001) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=13457 rows=21) (actual time=0.0393..0.0792 rows=21 loops=1)
    -> Nested loop inner join  (cost=13457 rows=14937) (actual time=0.0388..0.0778 rows=21 loops=1)
        -> Nested loop inner join  (cost=8229 rows=14937) (actual time=0.0343..0.05 rows=21 loops=1)
            -> Filter: (r1_0.reservation_id < 15001)  (cost=3001 rows=14937) (actual time=0.0285..0.0326 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 15001) (reverse)  (cost=3001 rows=14937) (actual time=0.0274..0.0304 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=669e-6..686e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00117..0.00119 rows=1 loops=21)
```

## 전체 목록 / 중간(751쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 15000,20
```
```
-> Limit/Offset: 20/15000 row(s)  (cost=18732 rows=20) (actual time=16.8..16.8 rows=20 loops=1)
    -> Nested loop inner join  (cost=18732 rows=15020) (actual time=0.0438..16.6 rows=15020 loops=1)
        -> Nested loop inner join  (cost=9762 rows=15020) (actual time=0.0386..8.76 rows=15020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=791 rows=15020) (actual time=0.0299..3 rows=15020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=282e-6..298e-6 rows=1 loops=15020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=416e-6..430e-6 rows=1 loops=15020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=1.47..1.47 rows=1 loops=1)
```

## 전체 목록 / 마지막(1500쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 29980,20
```
```
-> Limit/Offset: 20/29980 row(s)  (actual time=60.7..60.7 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 30000 row(s) per chunk  (actual time=59..60.2 rows=30000 loops=1)
        -> Stream results  (cost=17657 rows=32008) (actual time=0.102..52.4 rows=30000 loops=1)
            -> Nested loop inner join  (cost=17657 rows=32008) (actual time=0.0896..35 rows=30000 loops=1)
                -> Nested loop inner join  (cost=6454 rows=32008) (actual time=0.0842..17.7 rows=30000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0231..0.0351 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2134) (actual time=0.0224..1.11 rows=2000 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=470e-6..485e-6 rows=1 loops=30000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20857 rows=1) (actual time=32.3..32.3 rows=1 loops=1)
    -> Nested loop inner join  (cost=17657 rows=32008) (actual time=0.271..31.5 rows=30000 loops=1)
        -> Nested loop inner join  (cost=6454 rows=32008) (actual time=0.264..15.9 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0357..0.0463 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2134) (actual time=0.0991..0.994 rows=2000 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=417e-6..432e-6 rows=1 loops=30000)
```

## 전체 목록 / 마지막(1500쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (21 is null or r1_0.reservation_id<21) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=18.3 rows=20) (actual time=0.0292..0.0706 rows=20 loops=1)
    -> Nested loop inner join  (cost=18.3 rows=20) (actual time=0.0288..0.0695 rows=20 loops=1)
        -> Nested loop inner join  (cost=11.3 rows=20) (actual time=0.0247..0.0437 rows=20 loops=1)
            -> Filter: (r1_0.reservation_id < 21)  (cost=4.28 rows=20) (actual time=0.0192..0.0274 rows=20 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 21) (reverse)  (cost=4.28 rows=20) (actual time=0.0182..0.0254 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.255 rows=1) (actual time=672e-6..687e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.255 rows=1) (actual time=0.00115..0.00117 rows=1 loops=20)
```

## 전체 목록 / 마지막(1500쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 29980,20
```
```
-> Limit/Offset: 20/29980 row(s)  (actual time=60.9..60.9 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 30000 row(s) per chunk  (actual time=59.2..60.4 rows=30000 loops=1)
        -> Stream results  (cost=17657 rows=32008) (actual time=0.148..52.9 rows=30000 loops=1)
            -> Nested loop inner join  (cost=17657 rows=32008) (actual time=0.135..35.7 rows=30000 loops=1)
                -> Nested loop inner join  (cost=6454 rows=32008) (actual time=0.127..17.8 rows=30000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0364..0.0469 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2134) (actual time=0.0244..1.12 rows=2000 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=489e-6..504e-6 rows=1 loops=30000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=2..2 rows=1 loops=1)
```

## 결제 대기 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=1496 rows=2) (actual time=0.0394..0.0848 rows=20 loops=1)
    -> Nested loop inner join  (cost=1496 rows=2) (actual time=0.0388..0.0836 rows=20 loops=1)
        -> Nested loop inner join  (cost=749 rows=2) (actual time=0.0341..0.0572 rows=20 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1.85 rows=2) (actual time=0.025..0.0373 rows=20 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=1.85 rows=20) (actual time=0.0234..0.0327 rows=28 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=855e-6..870e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00118..0.00119 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=5450 rows=1) (actual time=6.14..6.14 rows=1 loops=1)
    -> Nested loop inner join  (cost=5151 rows=2987) (actual time=0.0734..6.11 rows=830 loops=1)
        -> Nested loop inner join  (cost=4105 rows=2987) (actual time=0.0688..5.48 rows=830 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=3060 rows=2987) (actual time=0.0598..5.13 rows=830 loops=1)
                -> Table scan on r1_0  (cost=3060 rows=29874) (actual time=0.0556..4.16 rows=30000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=324e-6..339e-6 rows=1 loops=830)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=638e-6..653e-6 rows=1 loops=830)
```

## 결제 대기 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=1496 rows=2.1) (actual time=0.136..0.203 rows=21 loops=1)
    -> Nested loop inner join  (cost=1496 rows=2.1) (actual time=0.136..0.202 rows=21 loops=1)
        -> Nested loop inner join  (cost=749 rows=2.1) (actual time=0.127..0.157 rows=21 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1.94 rows=2.1) (actual time=0.111..0.128 rows=21 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=1.94 rows=21) (actual time=0.108..0.121 rows=29 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00122..0.00124 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00203..0.00205 rows=1 loops=21)
```

## 결제 대기 / 첫(1쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=1496 rows=2) (actual time=0.04..0.0868 rows=20 loops=1)
    -> Nested loop inner join  (cost=1496 rows=2) (actual time=0.0395..0.0856 rows=20 loops=1)
        -> Nested loop inner join  (cost=749 rows=2) (actual time=0.0343..0.0577 rows=20 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1.85 rows=2) (actual time=0.0252..0.0377 rows=20 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=1.85 rows=20) (actual time=0.0236..0.033 rows=28 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=860e-6..875e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00126..0.00127 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=3358 rows=1) (actual time=3.9..3.9 rows=1 loops=1)
    -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=3060 rows=2987) (actual time=0.0469..3.87 rows=830 loops=1)
        -> Table scan on r1_0  (cost=3060 rows=29874) (actual time=0.0431..2.64 rows=30000 loops=1)
```

## 결제 대기 / 중간(21쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 400,20
```
```
-> Limit/Offset: 20/400 row(s)  (cost=1541 rows=0) (actual time=2.27..2.5 rows=20 loops=1)
    -> Nested loop inner join  (cost=1541 rows=42) (actual time=0.0459..2.49 rows=420 loops=1)
        -> Nested loop inner join  (cost=790 rows=42) (actual time=0.0407..2.17 rows=420 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=38.9 rows=42) (actual time=0.0316..1.99 rows=420 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=38.9 rows=420) (actual time=0.0303..1.67 rows=9696 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=311e-6..325e-6 rows=1 loops=420)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=658e-6..672e-6 rows=1 loops=420)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=5450 rows=1) (actual time=5.88..5.88 rows=1 loops=1)
    -> Nested loop inner join  (cost=5151 rows=2987) (actual time=0.0848..5.85 rows=830 loops=1)
        -> Nested loop inner join  (cost=4105 rows=2987) (actual time=0.0801..5.24 rows=830 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=3060 rows=2987) (actual time=0.0698..4.89 rows=830 loops=1)
                -> Table scan on r1_0  (cost=3060 rows=29874) (actual time=0.0647..3.99 rows=30000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=327e-6..342e-6 rows=1 loops=830)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=637e-6..651e-6 rows=1 loops=830)
```

## 결제 대기 / 중간(21쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (21447 is null or r1_0.reservation_id<21447) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4047 rows=21) (actual time=0.0648..0.371 rows=21 loops=1)
    -> Nested loop inner join  (cost=4047 rows=1494) (actual time=0.0642..0.37 rows=21 loops=1)
        -> Nested loop inner join  (cost=3524 rows=1494) (actual time=0.06..0.339 rows=21 loops=1)
            -> Filter: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 21447))  (cost=3001 rows=1494) (actual time=0.0541..0.322 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 21447) (reverse)  (cost=3001 rows=14937) (actual time=0.0293..0.277 rows=1243 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=675e-6..691e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.0013..0.00131 rows=1 loops=21)
```

## 결제 대기 / 중간(21쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 400,20
```
```
-> Limit/Offset: 20/400 row(s)  (cost=1541 rows=0) (actual time=2.38..2.63 rows=20 loops=1)
    -> Nested loop inner join  (cost=1541 rows=42) (actual time=0.0543..2.62 rows=420 loops=1)
        -> Nested loop inner join  (cost=790 rows=42) (actual time=0.0483..2.24 rows=420 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=38.9 rows=42) (actual time=0.0376..2.06 rows=420 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=38.9 rows=420) (actual time=0.0356..1.76 rows=9696 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=317e-6..331e-6 rows=1 loops=420)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=790e-6..805e-6 rows=1 loops=420)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=3358 rows=1) (actual time=3.44..3.44 rows=1 loops=1)
    -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=3060 rows=2987) (actual time=0.0473..3.42 rows=830 loops=1)
        -> Table scan on r1_0  (cost=3060 rows=29874) (actual time=0.0436..2.54 rows=30000 loops=1)
```

## 결제 대기 / 마지막(41쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 800,20
```
```
-> Limit/Offset: 20/800 row(s)  (cost=1586 rows=0) (actual time=6.84..7.03 rows=20 loops=1)
    -> Nested loop inner join  (cost=1586 rows=82) (actual time=0.0489..7.01 rows=820 loops=1)
        -> Nested loop inner join  (cost=831 rows=82) (actual time=0.0436..6.36 rows=820 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=76 rows=82) (actual time=0.0343..6.01 rows=820 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=76 rows=820) (actual time=0.0326..5.1 rows=29668 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=328e-6..343e-6 rows=1 loops=820)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=670e-6..685e-6 rows=1 loops=820)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=5450 rows=1) (actual time=6.24..6.24 rows=1 loops=1)
    -> Nested loop inner join  (cost=5151 rows=2987) (actual time=0.128..6.21 rows=830 loops=1)
        -> Nested loop inner join  (cost=4105 rows=2987) (actual time=0.12..5.54 rows=830 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=3060 rows=2987) (actual time=0.0896..5.17 rows=830 loops=1)
                -> Table scan on r1_0  (cost=3060 rows=29874) (actual time=0.0835..4.23 rows=30000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=320e-6..335e-6 rows=1 loops=830)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=706e-6..721e-6 rows=1 loops=830)
```

## 결제 대기 / 마지막(41쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (1278 is null or r1_0.reservation_id<1278) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=622 rows=21) (actual time=0.0848..0.283 rows=21 loops=1)
    -> Nested loop inner join  (cost=622 rows=230) (actual time=0.0843..0.282 rows=21 loops=1)
        -> Nested loop inner join  (cost=542 rows=230) (actual time=0.08..0.254 rows=21 loops=1)
            -> Filter: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 1278))  (cost=462 rows=230) (actual time=0.0743..0.238 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 1278) (reverse)  (cost=462 rows=2296) (actual time=0.0265..0.201 rows=955 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=619e-6..633e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00119..0.00121 rows=1 loops=21)
```

## 결제 대기 / 마지막(41쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 800,20
```
```
-> Limit/Offset: 20/800 row(s)  (cost=1586 rows=0) (actual time=6.82..6.99 rows=20 loops=1)
    -> Nested loop inner join  (cost=1586 rows=82) (actual time=0.0422..6.97 rows=820 loops=1)
        -> Nested loop inner join  (cost=831 rows=82) (actual time=0.0377..6.38 rows=820 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=76 rows=82) (actual time=0.0297..6.03 rows=820 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=76 rows=820) (actual time=0.028..5.12 rows=29668 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=323e-6..338e-6 rows=1 loops=820)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=618e-6..633e-6 rows=1 loops=820)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=3358 rows=1) (actual time=3.66..3.66 rows=1 loops=1)
    -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=3060 rows=2987) (actual time=0.0811..3.63 rows=830 loops=1)
        -> Table scan on r1_0  (cost=3060 rows=29874) (actual time=0.0742..2.71 rows=30000 loops=1)
```

## 흔한 키워드 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=14941 rows=20) (actual time=0.0374..0.248 rows=20 loops=1)
    -> Nested loop inner join  (cost=14941 rows=20) (actual time=0.037..0.247 rows=20 loops=1)
        -> Nested loop inner join  (cost=7471 rows=20) (actual time=0.0296..0.111 rows=122 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0497 rows=20) (actual time=0.0212..0.0545 rows=122 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=356e-6..371e-6 rows=1 loops=122)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00104..0.00105 rows=0.164 loops=122)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=783e-6..799e-6 rows=1 loops=122)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20857 rows=1) (actual time=37.2..37.2 rows=1 loops=1)
    -> Nested loop inner join  (cost=17657 rows=32008) (actual time=19.5..37 rows=6068 loops=1)
        -> Nested loop inner join  (cost=6454 rows=32008) (actual time=0.196..15.7 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0259..0.0346 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2134) (actual time=0.0932..0.975 rows=2000 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=640e-6..649e-6 rows=0.202 loops=30000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=405e-6..421e-6 rows=1 loops=30000)
```

## 흔한 키워드 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=14941 rows=21) (actual time=0.0494..0.292 rows=21 loops=1)
    -> Nested loop inner join  (cost=14941 rows=21) (actual time=0.049..0.291 rows=21 loops=1)
        -> Nested loop inner join  (cost=7471 rows=21) (actual time=0.0405..0.13 rows=125 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0523 rows=21) (actual time=0.0296..0.0678 rows=125 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=389e-6..404e-6 rows=1 loops=125)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00121..0.00122 rows=0.168 loops=125)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=953e-6..968e-6 rows=1 loops=125)
```

## 흔한 키워드 / 중간(152쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 3020,20
```
```
-> Limit/Offset: 20/3020 row(s)  (cost=15583 rows=20) (actual time=19.6..19.8 rows=20 loops=1)
    -> Nested loop inner join  (cost=15583 rows=3040) (actual time=0.0456..19.7 rows=3040 loops=1)
        -> Nested loop inner join  (cost=7811 rows=3040) (actual time=0.0384..8.94 rows=15132 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=38.3 rows=3040) (actual time=0.0299..3.03 rows=15132 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=289e-6..305e-6 rows=1 loops=15132)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=641e-6..651e-6 rows=0.201 loops=15132)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=411e-6..426e-6 rows=1 loops=15132)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20857 rows=1) (actual time=37..37 rows=1 loops=1)
    -> Nested loop inner join  (cost=17657 rows=32008) (actual time=19.2..36.9 rows=6068 loops=1)
        -> Nested loop inner join  (cost=6454 rows=32008) (actual time=0.183..16.2 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0197..0.0295 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2134) (actual time=0.0964..1.01 rows=2000 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=620e-6..629e-6 rows=0.202 loops=30000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=393e-6..409e-6 rows=1 loops=30000)
```

## 흔한 키워드 / 중간(152쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (14983 is null or r1_0.reservation_id<14983) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=13457 rows=21) (actual time=0.0527..0.241 rows=21 loops=1)
    -> Nested loop inner join  (cost=13457 rows=14937) (actual time=0.0522..0.24 rows=21 loops=1)
        -> Nested loop inner join  (cost=8229 rows=14937) (actual time=0.0311..0.105 rows=115 loops=1)
            -> Filter: (r1_0.reservation_id < 14983)  (cost=3001 rows=14937) (actual time=0.025..0.0528 rows=115 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 14983) (reverse)  (cost=3001 rows=14937) (actual time=0.024..0.047 rows=115 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=350e-6..365e-6 rows=1 loops=115)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.0011..0.00111 rows=0.183 loops=115)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=840e-6..855e-6 rows=1 loops=115)
```

## 흔한 키워드 / 마지막(303쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 6040,20
```
```
-> Limit/Offset: 20/6040 row(s)  (cost=16287 rows=20) (actual time=40..40.1 rows=20 loops=1)
    -> Nested loop inner join  (cost=16287 rows=6060) (actual time=0.0576..40 rows=6060 loops=1)
        -> Nested loop inner join  (cost=8212 rows=6060) (actual time=0.049..18.3 rows=29979 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=138 rows=6060) (actual time=0.0385..6.37 rows=29979 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=296e-6..311e-6 rows=1 loops=29979)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=652e-6..661e-6 rows=0.202 loops=29979)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=417e-6..432e-6 rows=1 loops=29979)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20857 rows=1) (actual time=38.2..38.2 rows=1 loops=1)
    -> Nested loop inner join  (cost=17657 rows=32008) (actual time=20.7..38 rows=6068 loops=1)
        -> Nested loop inner join  (cost=6454 rows=32008) (actual time=0.203..15.6 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0204..0.0287 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2134) (actual time=0.0959..0.973 rows=2000 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=643e-6..652e-6 rows=0.202 loops=30000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=425e-6..440e-6 rows=1 loops=30000)
```

## 흔한 키워드 / 마지막(303쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (151 is null or r1_0.reservation_id<151) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=135 rows=21) (actual time=0.0512..0.336 rows=21 loops=1)
    -> Nested loop inner join  (cost=135 rows=150) (actual time=0.0507..0.334 rows=21 loops=1)
        -> Nested loop inner join  (cost=82.9 rows=150) (actual time=0.0334..0.131 rows=130 loops=1)
            -> Filter: (r1_0.reservation_id < 151)  (cost=30.4 rows=150) (actual time=0.0268..0.0664 rows=130 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 151) (reverse)  (cost=30.4 rows=150) (actual time=0.0255..0.0595 rows=130 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.251 rows=1) (actual time=385e-6..400e-6 rows=1 loops=130)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.251 rows=1) (actual time=0.00149..0.0015 rows=0.162 loops=130)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.251 rows=1) (actual time=0.00121..0.00123 rows=1 loops=130)
```

## 희귀 키워드 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=14941 rows=20) (actual time=8.23..41.1 rows=3 loops=1)
    -> Nested loop inner join  (cost=14941 rows=20) (actual time=8.23..41.1 rows=3 loops=1)
        -> Nested loop inner join  (cost=7471 rows=20) (actual time=0.0317..19.6 rows=30000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0497 rows=20) (actual time=0.0225..7.89 rows=30000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=284e-6..300e-6 rows=1 loops=30000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=661e-6..661e-6 rows=100e-6 loops=30000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=399e-6..414e-6 rows=1 loops=30000)
```

## 희귀 키워드 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=14941 rows=21) (actual time=8.37..42 rows=3 loops=1)
    -> Nested loop inner join  (cost=14941 rows=21) (actual time=8.37..42 rows=3 loops=1)
        -> Nested loop inner join  (cost=7471 rows=21) (actual time=0.031..20.1 rows=30000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0523 rows=21) (actual time=0.0224..7.97 rows=30000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=287e-6..303e-6 rows=1 loops=30000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=673e-6..673e-6 rows=100e-6 loops=30000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=407e-6..422e-6 rows=1 loops=30000)
```

## 전체 목록 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=14917 rows=20) (actual time=0.0438..0.084 rows=20 loops=1)
    -> Nested loop inner join  (cost=14917 rows=20) (actual time=0.0434..0.0828 rows=20 loops=1)
        -> Nested loop inner join  (cost=7458 rows=20) (actual time=0.0387..0.0566 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0498 rows=20) (actual time=0.0297..0.0374 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=816e-6..830e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00117..0.00119 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20828 rows=1) (actual time=33..33 rows=1 loops=1)
    -> Nested loop inner join  (cost=17633 rows=31955) (actual time=0.165..32.1 rows=30000 loops=1)
        -> Nested loop inner join  (cost=6449 rows=31955) (actual time=0.161..16.1 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0172..0.0273 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2130) (actual time=0.0948..1.01 rows=2000 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=423e-6..438e-6 rows=1 loops=30000)
```

## 전체 목록 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=14917 rows=21) (actual time=0.0469..0.0956 rows=21 loops=1)
    -> Nested loop inner join  (cost=14917 rows=21) (actual time=0.0465..0.0944 rows=21 loops=1)
        -> Nested loop inner join  (cost=7458 rows=21) (actual time=0.0403..0.061 rows=21 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0524 rows=21) (actual time=0.0295..0.0389 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=896e-6..910e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00146..0.00147 rows=1 loops=21)
```

## 전체 목록 / 첫(1쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=14917 rows=20) (actual time=0.0686..0.128 rows=20 loops=1)
    -> Nested loop inner join  (cost=14917 rows=20) (actual time=0.068..0.127 rows=20 loops=1)
        -> Nested loop inner join  (cost=7458 rows=20) (actual time=0.0595..0.0822 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0498 rows=20) (actual time=0.0441..0.0539 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00125..0.00127 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00208..0.00209 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=1.96..1.96 rows=1 loops=1)
```

## 전체 목록 / 중간(751쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 15000,20
```
```
-> Limit/Offset: 20/15000 row(s)  (cost=18709 rows=20) (actual time=17.2..17.3 rows=20 loops=1)
    -> Nested loop inner join  (cost=18709 rows=15020) (actual time=0.0483..16.9 rows=15020 loops=1)
        -> Nested loop inner join  (cost=9751 rows=15020) (actual time=0.0425..9.02 rows=15020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=793 rows=15020) (actual time=0.0325..3.18 rows=15020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=284e-6..300e-6 rows=1 loops=15020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=426e-6..441e-6 rows=1 loops=15020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20828 rows=1) (actual time=31.6..31.6 rows=1 loops=1)
    -> Nested loop inner join  (cost=17633 rows=31955) (actual time=0.202..30.7 rows=30000 loops=1)
        -> Nested loop inner join  (cost=6449 rows=31955) (actual time=0.197..16 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0253..0.0358 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2130) (actual time=0.0962..0.996 rows=2000 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=390e-6..405e-6 rows=1 loops=30000)
```

## 전체 목록 / 중간(751쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (15001 is null or r1_0.reservation_id<15001) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=13435 rows=21) (actual time=0.0646..0.107 rows=21 loops=1)
    -> Nested loop inner join  (cost=13435 rows=14912) (actual time=0.0641..0.105 rows=21 loops=1)
        -> Nested loop inner join  (cost=8215 rows=14912) (actual time=0.0595..0.0744 rows=21 loops=1)
            -> Filter: (r1_0.reservation_id < 15001)  (cost=2996 rows=14912) (actual time=0.0528..0.0568 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 15001) (reverse)  (cost=2996 rows=14912) (actual time=0.0514..0.0544 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=671e-6..688e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00133..0.00135 rows=1 loops=21)
```

## 전체 목록 / 중간(751쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 15000,20
```
```
-> Limit/Offset: 20/15000 row(s)  (cost=18709 rows=20) (actual time=18.8..18.8 rows=20 loops=1)
    -> Nested loop inner join  (cost=18709 rows=15020) (actual time=0.109..18.2 rows=15020 loops=1)
        -> Nested loop inner join  (cost=9751 rows=15020) (actual time=0.0951..9.82 rows=15020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=793 rows=15020) (actual time=0.0606..3.36 rows=15020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=302e-6..318e-6 rows=1 loops=15020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=443e-6..459e-6 rows=1 loops=15020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=2.32..2.32 rows=1 loops=1)
```

## 전체 목록 / 마지막(1500쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 29980,20
```
```
-> Limit/Offset: 20/29980 row(s)  (actual time=63.7..63.7 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 30000 row(s) per chunk  (actual time=62.1..63.2 rows=30000 loops=1)
        -> Stream results  (cost=17633 rows=31955) (actual time=0.172..53.2 rows=30000 loops=1)
            -> Nested loop inner join  (cost=17633 rows=31955) (actual time=0.158..36 rows=30000 loops=1)
                -> Nested loop inner join  (cost=6449 rows=31955) (actual time=0.15..18.4 rows=30000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.044..0.0576 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2130) (actual time=0.0257..1.16 rows=2000 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=483e-6..499e-6 rows=1 loops=30000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20828 rows=1) (actual time=30.6..30.6 rows=1 loops=1)
    -> Nested loop inner join  (cost=17633 rows=31955) (actual time=0.196..29.9 rows=30000 loops=1)
        -> Nested loop inner join  (cost=6449 rows=31955) (actual time=0.191..15.3 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0218..0.0303 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2130) (actual time=0.0968..0.954 rows=2000 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=386e-6..401e-6 rows=1 loops=30000)
```

## 전체 목록 / 마지막(1500쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (21 is null or r1_0.reservation_id<21) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=18.3 rows=20) (actual time=0.0358..0.0743 rows=20 loops=1)
    -> Nested loop inner join  (cost=18.3 rows=20) (actual time=0.0355..0.0733 rows=20 loops=1)
        -> Nested loop inner join  (cost=11.3 rows=20) (actual time=0.0316..0.0491 rows=20 loops=1)
            -> Filter: (r1_0.reservation_id < 21)  (cost=4.28 rows=20) (actual time=0.026..0.0335 rows=20 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 21) (reverse)  (cost=4.28 rows=20) (actual time=0.025..0.0317 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.255 rows=1) (actual time=639e-6..654e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.255 rows=1) (actual time=0.00109..0.0011 rows=1 loops=20)
```

## 전체 목록 / 마지막(1500쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 29980,20
```
```
-> Limit/Offset: 20/29980 row(s)  (actual time=58.8..58.8 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 30000 row(s) per chunk  (actual time=57.2..58.3 rows=30000 loops=1)
        -> Stream results  (cost=17633 rows=31955) (actual time=0.0995..50.3 rows=30000 loops=1)
            -> Nested loop inner join  (cost=17633 rows=31955) (actual time=0.089..33.6 rows=30000 loops=1)
                -> Nested loop inner join  (cost=6449 rows=31955) (actual time=0.0836..17 rows=30000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.023..0.0359 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2130) (actual time=0.0253..1.06 rows=2000 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=450e-6..465e-6 rows=1 loops=30000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=2.01..2.01 rows=1 loops=1)
```

## 결제 대기 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=872 rows=20) (actual time=0.0617..0.0957 rows=20 loops=1)
    -> Nested loop inner join  (cost=872 rows=830) (actual time=0.0614..0.0947 rows=20 loops=1)
        -> Nested loop inner join  (cost=581 rows=830) (actual time=0.0576..0.0712 rows=20 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=290 rows=830) (actual time=0.0526..0.0566 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=579e-6..593e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00106..0.00107 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=954 rows=1) (actual time=1.63..1.63 rows=1 loops=1)
    -> Nested loop inner join  (cost=872 rows=830) (actual time=0.108..1.6 rows=830 loops=1)
        -> Nested loop inner join  (cost=581 rows=830) (actual time=0.105..1.05 rows=830 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=290 rows=830) (actual time=0.0991..0.737 rows=830 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=276e-6..291e-6 rows=1 loops=830)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=567e-6..582e-6 rows=1 loops=830)
```

## 결제 대기 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=872 rows=21) (actual time=0.121..0.175 rows=21 loops=1)
    -> Nested loop inner join  (cost=872 rows=830) (actual time=0.12..0.173 rows=21 loops=1)
        -> Nested loop inner join  (cost=581 rows=830) (actual time=0.113..0.131 rows=21 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=290 rows=830) (actual time=0.101..0.107 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=944e-6..959e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00187..0.00189 rows=1 loops=21)
```

## 결제 대기 / 첫(1쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=872 rows=20) (actual time=0.071..0.109 rows=20 loops=1)
    -> Nested loop inner join  (cost=872 rows=830) (actual time=0.0706..0.107 rows=20 loops=1)
        -> Nested loop inner join  (cost=581 rows=830) (actual time=0.0658..0.0801 rows=20 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=290 rows=830) (actual time=0.0597..0.064 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=650e-6..665e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00125..0.00127 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=188 rows=1) (actual time=0.158..0.158 rows=1 loops=1)
    -> Covering index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=105 rows=830) (actual time=0.0258..0.134 rows=830 loops=1)
```

## 결제 대기 / 중간(21쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 400,20
```
```
-> Limit/Offset: 20/400 row(s)  (cost=872 rows=20) (actual time=1.27..1.3 rows=20 loops=1)
    -> Nested loop inner join  (cost=872 rows=830) (actual time=0.149..1.29 rows=420 loops=1)
        -> Nested loop inner join  (cost=581 rows=830) (actual time=0.14..0.804 rows=420 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=290 rows=830) (actual time=0.114..0.612 rows=420 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=349e-6..364e-6 rows=1 loops=420)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00104..0.00106 rows=1 loops=420)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=954 rows=1) (actual time=1.66..1.66 rows=1 loops=1)
    -> Nested loop inner join  (cost=872 rows=830) (actual time=0.141..1.63 rows=830 loops=1)
        -> Nested loop inner join  (cost=581 rows=830) (actual time=0.137..1.03 rows=830 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=290 rows=830) (actual time=0.131..0.71 rows=830 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=290e-6..304e-6 rows=1 loops=830)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=604e-6..619e-6 rows=1 loops=830)
```

## 결제 대기 / 중간(21쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (21447 is null or r1_0.reservation_id<21447) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=495 rows=21) (actual time=0.0992..0.14 rows=21 loops=1)
    -> Nested loop inner join  (cost=495 rows=430) (actual time=0.0985..0.139 rows=21 loops=1)
        -> Nested loop inner join  (cost=344 rows=430) (actual time=0.0935..0.109 rows=21 loops=1)
            -> Index range scan on r1_0 using idx_reservation_status_id over (status = 'waiting_payment' AND reservation_id < 21447) (reverse), with index condition: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 21447))  (cost=194 rows=430) (actual time=0.0868..0.0912 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=654e-6..669e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.0013..0.00131 rows=1 loops=21)
```

## 결제 대기 / 중간(21쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 400,20
```
```
-> Limit/Offset: 20/400 row(s)  (cost=872 rows=20) (actual time=0.969..0.996 rows=20 loops=1)
    -> Nested loop inner join  (cost=872 rows=830) (actual time=0.0791..0.987 rows=420 loops=1)
        -> Nested loop inner join  (cost=581 rows=830) (actual time=0.0739..0.613 rows=420 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=290 rows=830) (actual time=0.0672..0.444 rows=420 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=298e-6..313e-6 rows=1 loops=420)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=790e-6..805e-6 rows=1 loops=420)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=188 rows=1) (actual time=0.172..0.172 rows=1 loops=1)
    -> Covering index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=105 rows=830) (actual time=0.0353..0.147 rows=830 loops=1)
```

## 결제 대기 / 마지막(41쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 800,20
```
```
-> Limit/Offset: 20/800 row(s)  (cost=872 rows=20) (actual time=1.88..1.93 rows=20 loops=1)
    -> Nested loop inner join  (cost=872 rows=830) (actual time=0.0761..1.91 rows=820 loops=1)
        -> Nested loop inner join  (cost=581 rows=830) (actual time=0.0702..1.17 rows=820 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=290 rows=830) (actual time=0.0632..0.841 rows=820 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=293e-6..308e-6 rows=1 loops=820)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=812e-6..827e-6 rows=1 loops=820)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=954 rows=1) (actual time=1.86..1.86 rows=1 loops=1)
    -> Nested loop inner join  (cost=872 rows=830) (actual time=0.124..1.84 rows=830 loops=1)
        -> Nested loop inner join  (cost=581 rows=830) (actual time=0.12..1.17 rows=830 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=290 rows=830) (actual time=0.113..0.819 rows=830 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=304e-6..319e-6 rows=1 loops=830)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=711e-6..726e-6 rows=1 loops=830)
```

## 결제 대기 / 마지막(41쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (1278 is null or r1_0.reservation_id<1278) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=34.8 rows=21) (actual time=0.0363..0.102 rows=21 loops=1)
    -> Nested loop inner join  (cost=34.8 rows=30) (actual time=0.0356..0.101 rows=21 loops=1)
        -> Nested loop inner join  (cost=24.3 rows=30) (actual time=0.0315..0.0737 rows=21 loops=1)
            -> Index range scan on r1_0 using idx_reservation_status_id over (status = 'waiting_payment' AND reservation_id < 1278) (reverse), with index condition: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 1278))  (cost=13.8 rows=30) (actual time=0.0257..0.0571 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.253 rows=1) (actual time=639e-6..654e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.253 rows=1) (actual time=0.00115..0.00116 rows=1 loops=21)
```

## 결제 대기 / 마지막(41쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 800,20
```
```
-> Limit/Offset: 20/800 row(s)  (cost=872 rows=20) (actual time=1.78..1.83 rows=20 loops=1)
    -> Nested loop inner join  (cost=872 rows=830) (actual time=0.0736..1.81 rows=820 loops=1)
        -> Nested loop inner join  (cost=581 rows=830) (actual time=0.069..1.2 rows=820 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=290 rows=830) (actual time=0.0625..0.824 rows=820 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=338e-6..355e-6 rows=1 loops=820)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=634e-6..651e-6 rows=1 loops=820)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=188 rows=1) (actual time=0.142..0.142 rows=1 loops=1)
    -> Covering index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=105 rows=830) (actual time=0.0218..0.12 rows=830 loops=1)
```

## 흔한 키워드 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=14917 rows=20) (actual time=0.0378..0.273 rows=20 loops=1)
    -> Nested loop inner join  (cost=14917 rows=20) (actual time=0.0374..0.271 rows=20 loops=1)
        -> Nested loop inner join  (cost=7458 rows=20) (actual time=0.0301..0.131 rows=122 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0498 rows=20) (actual time=0.0212..0.056 rows=122 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=377e-6..393e-6 rows=1 loops=122)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00107..0.00108 rows=0.164 loops=122)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=799e-6..815e-6 rows=1 loops=122)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20828 rows=1) (actual time=50.8..50.8 rows=1 loops=1)
    -> Nested loop inner join  (cost=17633 rows=31955) (actual time=30..50.6 rows=6068 loops=1)
        -> Nested loop inner join  (cost=6449 rows=31955) (actual time=0.188..25.8 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0218..0.0916 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2130) (actual time=0.116..1.64 rows=2000 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=755e-6..764e-6 rows=0.202 loops=30000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=482e-6..498e-6 rows=1 loops=30000)
```

## 흔한 키워드 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=14917 rows=21) (actual time=0.0973..0.401 rows=21 loops=1)
    -> Nested loop inner join  (cost=14917 rows=21) (actual time=0.0964..0.399 rows=21 loops=1)
        -> Nested loop inner join  (cost=7458 rows=21) (actual time=0.0819..0.179 rows=125 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0524 rows=21) (actual time=0.0461..0.0896 rows=125 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=598e-6..613e-6 rows=1 loops=125)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00168..0.00169 rows=0.168 loops=125)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.0014..0.00142 rows=1 loops=125)
```

## 흔한 키워드 / 중간(152쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 3020,20
```
```
-> Limit/Offset: 20/3020 row(s)  (cost=15559 rows=20) (actual time=20..20.2 rows=20 loops=1)
    -> Nested loop inner join  (cost=15559 rows=3040) (actual time=0.0462..20.1 rows=3040 loops=1)
        -> Nested loop inner join  (cost=7799 rows=3040) (actual time=0.0388..8.79 rows=15132 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=38.4 rows=3040) (actual time=0.03..2.96 rows=15132 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=283e-6..298e-6 rows=1 loops=15132)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=674e-6..684e-6 rows=0.201 loops=15132)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=422e-6..437e-6 rows=1 loops=15132)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20828 rows=1) (actual time=42.7..42.7 rows=1 loops=1)
    -> Nested loop inner join  (cost=17633 rows=31955) (actual time=20.5..42.5 rows=6068 loops=1)
        -> Nested loop inner join  (cost=6449 rows=31955) (actual time=0.203..19.7 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0255..0.0396 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2130) (actual time=0.123..1.24 rows=2000 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=685e-6..695e-6 rows=0.202 loops=30000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=447e-6..463e-6 rows=1 loops=30000)
```

## 흔한 키워드 / 중간(152쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (14983 is null or r1_0.reservation_id<14983) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=13435 rows=21) (actual time=0.0524..0.235 rows=21 loops=1)
    -> Nested loop inner join  (cost=13435 rows=14912) (actual time=0.052..0.234 rows=21 loops=1)
        -> Nested loop inner join  (cost=8215 rows=14912) (actual time=0.0323..0.105 rows=115 loops=1)
            -> Filter: (r1_0.reservation_id < 14983)  (cost=2996 rows=14912) (actual time=0.0271..0.0533 rows=115 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 14983) (reverse)  (cost=2996 rows=14912) (actual time=0.0261..0.0475 rows=115 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=338e-6..353e-6 rows=1 loops=115)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00105..0.00106 rows=0.183 loops=115)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=787e-6..803e-6 rows=1 loops=115)
```

## 흔한 키워드 / 마지막(303쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 6040,20
```
```
-> Limit/Offset: 20/6040 row(s)  (cost=16262 rows=20) (actual time=42..42.2 rows=20 loops=1)
    -> Nested loop inner join  (cost=16262 rows=6060) (actual time=0.0473..42.1 rows=6060 loops=1)
        -> Nested loop inner join  (cost=8200 rows=6060) (actual time=0.0393..18.6 rows=29979 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=138 rows=6060) (actual time=0.0307..6.16 rows=29979 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=311e-6..327e-6 rows=1 loops=29979)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=706e-6..719e-6 rows=0.202 loops=29979)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=455e-6..471e-6 rows=1 loops=29979)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=20828 rows=1) (actual time=42.3..42.3 rows=1 loops=1)
    -> Nested loop inner join  (cost=17633 rows=31955) (actual time=22.3..42.1 rows=6068 loops=1)
        -> Nested loop inner join  (cost=6449 rows=31955) (actual time=0.174..18.7 rows=30000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0202..0.0371 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=231 rows=2130) (actual time=0.128..1.18 rows=2000 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=705e-6..714e-6 rows=0.202 loops=30000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=477e-6..494e-6 rows=1 loops=30000)
```

## 흔한 키워드 / 마지막(303쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (151 is null or r1_0.reservation_id<151) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=135 rows=21) (actual time=0.0471..0.281 rows=21 loops=1)
    -> Nested loop inner join  (cost=135 rows=150) (actual time=0.0465..0.28 rows=21 loops=1)
        -> Nested loop inner join  (cost=82.9 rows=150) (actual time=0.0304..0.128 rows=130 loops=1)
            -> Filter: (r1_0.reservation_id < 151)  (cost=30.4 rows=150) (actual time=0.0246..0.0631 rows=130 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 151) (reverse)  (cost=30.4 rows=150) (actual time=0.0235..0.0563 rows=130 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.251 rows=1) (actual time=382e-6..398e-6 rows=1 loops=130)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.251 rows=1) (actual time=0.00109..0.00109 rows=0.162 loops=130)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.251 rows=1) (actual time=797e-6..813e-6 rows=1 loops=130)
```

## 희귀 키워드 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=14917 rows=20) (actual time=8.49..43.9 rows=3 loops=1)
    -> Nested loop inner join  (cost=14917 rows=20) (actual time=8.49..43.9 rows=3 loops=1)
        -> Nested loop inner join  (cost=7458 rows=20) (actual time=0.0329..20.2 rows=30000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0498 rows=20) (actual time=0.0235..7.74 rows=30000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=311e-6..327e-6 rows=1 loops=30000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=728e-6..728e-6 rows=100e-6 loops=30000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=442e-6..458e-6 rows=1 loops=30000)
```

## 희귀 키워드 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=14917 rows=21) (actual time=8.42..44.8 rows=3 loops=1)
    -> Nested loop inner join  (cost=14917 rows=21) (actual time=8.42..44.8 rows=3 loops=1)
        -> Nested loop inner join  (cost=7458 rows=21) (actual time=0.0323..20.8 rows=30000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0524 rows=21) (actual time=0.0236..8.4 rows=30000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=303e-6..320e-6 rows=1 loops=30000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=737e-6..737e-6 rows=100e-6 loops=30000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=454e-6..470e-6 rows=1 loops=30000)
```
