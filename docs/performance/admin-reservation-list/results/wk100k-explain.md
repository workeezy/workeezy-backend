# wk100k 실행 계획 (EXPLAIN ANALYZE)

앱이 실제로 보낸 SQL을 general log에서 가져와 그대로 실행한 결과다.

## 전체 목록 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=49632 rows=20) (actual time=0.0549..0.113 rows=20 loops=1)
    -> Nested loop inner join  (cost=49632 rows=20) (actual time=0.0541..0.111 rows=20 loops=1)
        -> Nested loop inner join  (cost=24816 rows=20) (actual time=0.0481..0.0759 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.044 rows=20) (actual time=0.0274..0.0352 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00146..0.00148 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00164..0.00165 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68223 rows=1) (actual time=120..120 rows=1 loops=1)
    -> Nested loop inner join  (cost=57589 rows=106346) (actual time=0.351..118 rows=100000 loops=1)
        -> Nested loop inner join  (cost=20368 rows=106346) (actual time=0.344..63.5 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0202..0.0377 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7090) (actual time=0.203..4.01 rows=6667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=438e-6..453e-6 rows=1 loops=100000)
```

## 전체 목록 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=49632 rows=21) (actual time=0.0415..0.0982 rows=21 loops=1)
    -> Nested loop inner join  (cost=49632 rows=21) (actual time=0.0409..0.0968 rows=21 loops=1)
        -> Nested loop inner join  (cost=24816 rows=21) (actual time=0.0348..0.0649 rows=21 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0462 rows=21) (actual time=0.0237..0.0322 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00141..0.00142 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00136..0.00138 rows=1 loops=21)
```

## 전체 목록 / 첫(1쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=49632 rows=20) (actual time=0.04..0.0904 rows=20 loops=1)
    -> Nested loop inner join  (cost=49632 rows=20) (actual time=0.0395..0.0892 rows=20 loops=1)
        -> Nested loop inner join  (cost=24816 rows=20) (actual time=0.0341..0.0591 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.044 rows=20) (actual time=0.0233..0.0304 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00128..0.0013 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00136..0.00138 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=3.46..3.46 rows=1 loops=1)
```

## 전체 목록 / 중간(2501쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 50000,20
```
```
-> Limit/Offset: 20/50000 row(s)  (cost=62262 rows=20) (actual time=63.7..63.7 rows=20 loops=1)
    -> Nested loop inner join  (cost=62262 rows=50020) (actual time=0.0505..62.7 rows=50020 loops=1)
        -> Nested loop inner join  (cost=32446 rows=50020) (actual time=0.0452..31.9 rows=50020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=2630 rows=50020) (actual time=0.0345..10.4 rows=50020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=324e-6..340e-6 rows=1 loops=50020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=496e-6..512e-6 rows=1 loops=50020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68223 rows=1) (actual time=127..127 rows=1 loops=1)
    -> Nested loop inner join  (cost=57589 rows=106346) (actual time=0.302..124 rows=100000 loops=1)
        -> Nested loop inner join  (cost=20368 rows=106346) (actual time=0.296..65.8 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0182..0.0379 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7090) (actual time=0.194..4.15 rows=6667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=462e-6..478e-6 rows=1 loops=100000)
```

## 전체 목록 / 중간(2501쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (50001 is null or r1_0.reservation_id<50001) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=44706 rows=21) (actual time=0.0431..0.0913 rows=21 loops=1)
    -> Nested loop inner join  (cost=44706 rows=49628) (actual time=0.0425..0.0899 rows=21 loops=1)
        -> Nested loop inner join  (cost=27336 rows=49628) (actual time=0.0377..0.0589 rows=21 loops=1)
            -> Filter: (r1_0.reservation_id < 50001)  (cost=9967 rows=49628) (actual time=0.0303..0.0341 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 50001) (reverse)  (cost=9967 rows=49628) (actual time=0.0291..0.0319 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00104..0.00105 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00135..0.00137 rows=1 loops=21)
```

## 전체 목록 / 중간(2501쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 50000,20
```
```
-> Limit/Offset: 20/50000 row(s)  (cost=62262 rows=20) (actual time=60..60 rows=20 loops=1)
    -> Nested loop inner join  (cost=62262 rows=50020) (actual time=0.0878..59 rows=50020 loops=1)
        -> Nested loop inner join  (cost=32446 rows=50020) (actual time=0.079..31.6 rows=50020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=2630 rows=50020) (actual time=0.0605..10.4 rows=50020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=318e-6..333e-6 rows=1 loops=50020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=443e-6..458e-6 rows=1 loops=50020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=3.18..3.18 rows=1 loops=1)
```

## 전체 목록 / 마지막(5000쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 99980,20
```
```
-> Limit/Offset: 20/99980 row(s)  (actual time=230..230 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 100000 row(s) per chunk  (actual time=224..228 rows=100000 loops=1)
        -> Stream results  (cost=57589 rows=106346) (actual time=0.199..193 rows=100000 loops=1)
            -> Nested loop inner join  (cost=57589 rows=106346) (actual time=0.181..135 rows=100000 loops=1)
                -> Nested loop inner join  (cost=20368 rows=106346) (actual time=0.171..69.5 rows=100000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0494..0.0715 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7090) (actual time=0.0328..4.39 rows=6667 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=545e-6..560e-6 rows=1 loops=100000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68223 rows=1) (actual time=118..118 rows=1 loops=1)
    -> Nested loop inner join  (cost=57589 rows=106346) (actual time=0.308..116 rows=100000 loops=1)
        -> Nested loop inner join  (cost=20368 rows=106346) (actual time=0.302..61.5 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0216..0.0373 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7090) (actual time=0.203..3.87 rows=6667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=434e-6..449e-6 rows=1 loops=100000)
```

## 전체 목록 / 마지막(5000쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (21 is null or r1_0.reservation_id<21) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=18.3 rows=20) (actual time=0.029..0.0765 rows=20 loops=1)
    -> Nested loop inner join  (cost=18.3 rows=20) (actual time=0.0286..0.0754 rows=20 loops=1)
        -> Nested loop inner join  (cost=11.3 rows=20) (actual time=0.0248..0.0489 rows=20 loops=1)
            -> Filter: (r1_0.reservation_id < 21)  (cost=4.28 rows=20) (actual time=0.0203..0.0288 rows=20 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 21) (reverse)  (cost=4.28 rows=20) (actual time=0.0194..0.0269 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.255 rows=1) (actual time=856e-6..872e-6 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.255 rows=1) (actual time=0.00119..0.00121 rows=1 loops=20)
```

## 전체 목록 / 마지막(5000쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 99980,20
```
```
-> Limit/Offset: 20/99980 row(s)  (actual time=228..228 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 100000 row(s) per chunk  (actual time=222..227 rows=100000 loops=1)
        -> Stream results  (cost=57589 rows=106346) (actual time=0.2..193 rows=100000 loops=1)
            -> Nested loop inner join  (cost=57589 rows=106346) (actual time=0.182..133 rows=100000 loops=1)
                -> Nested loop inner join  (cost=20368 rows=106346) (actual time=0.172..67.7 rows=100000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0374..0.0598 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7090) (actual time=0.0343..4.28 rows=6667 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=546e-6..561e-6 rows=1 loops=100000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=3.35..3.35 rows=1 loops=1)
```

## 결제 대기 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4965 rows=2) (actual time=0.0418..0.127 rows=20 loops=1)
    -> Nested loop inner join  (cost=4965 rows=2) (actual time=0.0411..0.126 rows=20 loops=1)
        -> Nested loop inner join  (cost=2483 rows=2) (actual time=0.0356..0.0785 rows=20 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1.84 rows=2) (actual time=0.0254..0.0458 rows=20 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=1.84 rows=20) (actual time=0.0239..0.0402 rows=38 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00147..0.00149 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00219..0.00221 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=18082 rows=1) (actual time=23.6..23.6 rows=1 loops=1)
    -> Nested loop inner join  (cost=17090 rows=9926) (actual time=0.0902..23.5 rows=4194 loops=1)
        -> Nested loop inner join  (cost=13616 rows=9926) (actual time=0.0843..20.3 rows=4194 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=10142 rows=9926) (actual time=0.072..18.3 rows=4194 loops=1)
                -> Table scan on r1_0  (cost=10142 rows=99256) (actual time=0.0638..14.5 rows=100000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=365e-6..385e-6 rows=1 loops=4194)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=652e-6..668e-6 rows=1 loops=4194)
```

## 결제 대기 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4965 rows=2.1) (actual time=0.0384..0.104 rows=21 loops=1)
    -> Nested loop inner join  (cost=4965 rows=2.1) (actual time=0.038..0.102 rows=21 loops=1)
        -> Nested loop inner join  (cost=2484 rows=2.1) (actual time=0.0332..0.0727 rows=21 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1.94 rows=2.1) (actual time=0.0238..0.0422 rows=21 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=1.94 rows=21) (actual time=0.0225..0.0375 rows=41 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00132..0.00133 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00129..0.00131 rows=1 loops=21)
```

## 결제 대기 / 첫(1쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4965 rows=2) (actual time=0.0397..0.109 rows=20 loops=1)
    -> Nested loop inner join  (cost=4965 rows=2) (actual time=0.0391..0.108 rows=20 loops=1)
        -> Nested loop inner join  (cost=2483 rows=2) (actual time=0.0339..0.0751 rows=20 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=1.84 rows=2) (actual time=0.0239..0.0432 rows=20 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=1.84 rows=20) (actual time=0.0222..0.0379 rows=38 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00145..0.00146 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00148..0.0015 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=11134 rows=1) (actual time=15.6..15.6 rows=1 loops=1)
    -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=10142 rows=9926) (actual time=0.056..15.4 rows=4194 loops=1)
        -> Table scan on r1_0  (cost=10142 rows=99256) (actual time=0.049..11.8 rows=100000 loops=1)
```

## 결제 대기 / 중간(105쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 2080,20
```
```
-> Limit/Offset: 20/2080 row(s)  (cost=5199 rows=0) (actual time=3.49..3.52 rows=20 loops=1)
    -> Nested loop inner join  (cost=5199 rows=210) (actual time=0.0488..3.47 rows=2100 loops=1)
        -> Nested loop inner join  (cost=2696 rows=210) (actual time=0.0435..1.9 rows=2100 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=194 rows=210) (actual time=0.0341..0.985 rows=2100 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=194 rows=2100) (actual time=0.0326..0.736 rows=3505 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=330e-6..345e-6 rows=1 loops=2100)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=644e-6..660e-6 rows=1 loops=2100)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=18082 rows=1) (actual time=23.1..23.1 rows=1 loops=1)
    -> Nested loop inner join  (cost=17090 rows=9926) (actual time=0.0777..22.9 rows=4194 loops=1)
        -> Nested loop inner join  (cost=13616 rows=9926) (actual time=0.0731..19.9 rows=4194 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=10142 rows=9926) (actual time=0.0635..17 rows=4194 loops=1)
                -> Table scan on r1_0  (cost=10142 rows=99256) (actual time=0.0565..13.8 rows=100000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=581e-6..595e-6 rows=1 loops=4194)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=624e-6..638e-6 rows=1 loops=4194)
```

## 결제 대기 / 중간(105쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (96525 is null or r1_0.reservation_id<96525) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=13440 rows=21) (actual time=0.0429..0.0916 rows=21 loops=1)
    -> Nested loop inner join  (cost=13440 rows=4963) (actual time=0.0423..0.0902 rows=21 loops=1)
        -> Nested loop inner join  (cost=11703 rows=4963) (actual time=0.0377..0.0611 rows=21 loops=1)
            -> Filter: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 96525))  (cost=9967 rows=4963) (actual time=0.0308..0.0372 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 96525) (reverse)  (cost=9967 rows=49628) (actual time=0.0271..0.0313 rows=32 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=983e-6..1e-3 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00124..0.00126 rows=1 loops=21)
```

## 결제 대기 / 중간(105쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 2080,20
```
```
-> Limit/Offset: 20/2080 row(s)  (cost=5199 rows=0) (actual time=3.41..3.44 rows=20 loops=1)
    -> Nested loop inner join  (cost=5199 rows=210) (actual time=0.0476..3.39 rows=2100 loops=1)
        -> Nested loop inner join  (cost=2696 rows=210) (actual time=0.043..1.91 rows=2100 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=194 rows=210) (actual time=0.0335..0.958 rows=2100 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=194 rows=2100) (actual time=0.032..0.713 rows=3505 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=350e-6..365e-6 rows=1 loops=2100)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=602e-6..617e-6 rows=1 loops=2100)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=11134 rows=1) (actual time=14.6..14.6 rows=1 loops=1)
    -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=10142 rows=9926) (actual time=0.0661..14.5 rows=4194 loops=1)
        -> Table scan on r1_0  (cost=10142 rows=99256) (actual time=0.0586..10.6 rows=100000 loops=1)
```

## 결제 대기 / 마지막(209쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 4160,20
```
```
-> Limit/Offset: 20/4160 row(s)  (cost=5433 rows=0) (actual time=29.2..29.5 rows=20 loops=1)
    -> Nested loop inner join  (cost=5433 rows=418) (actual time=0.0505..29.4 rows=4180 loops=1)
        -> Nested loop inner join  (cost=2910 rows=418) (actual time=0.0452..26.1 rows=4180 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=387 rows=418) (actual time=0.0349..23.8 rows=4180 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=387 rows=4180) (actual time=0.0333..20 rows=99314 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=426e-6..444e-6 rows=1 loops=4180)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=683e-6..699e-6 rows=1 loops=4180)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=18082 rows=1) (actual time=26.4..26.4 rows=1 loops=1)
    -> Nested loop inner join  (cost=17090 rows=9926) (actual time=0.0865..26.2 rows=4194 loops=1)
        -> Nested loop inner join  (cost=13616 rows=9926) (actual time=0.0815..22.7 rows=4194 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=10142 rows=9926) (actual time=0.0709..20.5 rows=4194 loops=1)
                -> Table scan on r1_0  (cost=10142 rows=99256) (actual time=0.063..16.9 rows=100000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=396e-6..413e-6 rows=1 loops=4194)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=717e-6..734e-6 rows=1 loops=4194)
```

## 결제 대기 / 마지막(209쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (1969 is null or r1_0.reservation_id<1969) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=1003 rows=21) (actual time=0.0682..0.454 rows=21 loops=1)
    -> Nested loop inner join  (cost=1003 rows=370) (actual time=0.0678..0.452 rows=21 loops=1)
        -> Nested loop inner join  (cost=874 rows=370) (actual time=0.0605..0.404 rows=21 loops=1)
            -> Filter: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 1969))  (cost=744 rows=370) (actual time=0.052..0.372 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 1969) (reverse)  (cost=744 rows=3704) (actual time=0.044..0.322 rows=1358 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00135..0.00136 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00215..0.00217 rows=1 loops=21)
```

## 결제 대기 / 마지막(209쪽) / countNoJoin / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 4160,20
```
```
-> Limit/Offset: 20/4160 row(s)  (cost=5433 rows=0) (actual time=26.1..26.4 rows=20 loops=1)
    -> Nested loop inner join  (cost=5433 rows=418) (actual time=0.0619..26.3 rows=4180 loops=1)
        -> Nested loop inner join  (cost=2910 rows=418) (actual time=0.0557..23.2 rows=4180 loops=1)
            -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=387 rows=418) (actual time=0.0435..21.3 rows=4180 loops=1)
                -> Index scan on r1_0 using PRIMARY (reverse)  (cost=387 rows=4180) (actual time=0.0415..17.9 rows=99314 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=361e-6..376e-6 rows=1 loops=4180)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=624e-6..639e-6 rows=1 loops=4180)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=11134 rows=1) (actual time=13.2..13.2 rows=1 loops=1)
    -> Filter: (r1_0.`status` = 'waiting_payment')  (cost=10142 rows=9926) (actual time=0.0804..13 rows=4194 loops=1)
        -> Table scan on r1_0  (cost=10142 rows=99256) (actual time=0.0739..9.77 rows=100000 loops=1)
```

## 흔한 키워드 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=49632 rows=20) (actual time=0.0611..0.322 rows=20 loops=1)
    -> Nested loop inner join  (cost=49632 rows=20) (actual time=0.0606..0.321 rows=20 loops=1)
        -> Nested loop inner join  (cost=24816 rows=20) (actual time=0.0314..0.141 rows=139 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.044 rows=20) (actual time=0.0219..0.061 rows=139 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=467e-6..483e-6 rows=1 loops=139)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00122..0.00123 rows=0.144 loops=139)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=959e-6..974e-6 rows=1 loops=139)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68223 rows=1) (actual time=156..156 rows=1 loops=1)
    -> Nested loop inner join  (cost=57589 rows=106346) (actual time=78.8..156 rows=19863 loops=1)
        -> Nested loop inner join  (cost=20368 rows=106346) (actual time=0.35..70.6 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0258..0.0496 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7090) (actual time=0.198..4.47 rows=6667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=778e-6..787e-6 rows=0.199 loops=100000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=542e-6..562e-6 rows=1 loops=100000)
```

## 흔한 키워드 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=49632 rows=21) (actual time=0.0745..0.357 rows=21 loops=1)
    -> Nested loop inner join  (cost=49632 rows=21) (actual time=0.074..0.356 rows=21 loops=1)
        -> Nested loop inner join  (cost=24816 rows=21) (actual time=0.0389..0.156 rows=143 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0462 rows=21) (actual time=0.0266..0.0692 rows=143 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=497e-6..513e-6 rows=1 loops=143)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00133..0.00133 rows=0.147 loops=143)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00106..0.00107 rows=1 loops=143)
```

## 흔한 키워드 / 중간(497쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 9920,20
```
```
-> Limit/Offset: 20/9920 row(s)  (cost=51737 rows=20) (actual time=74.2..74.2 rows=20 loops=1)
    -> Nested loop inner join  (cost=51737 rows=9940) (actual time=0.0839..74 rows=9940 loops=1)
        -> Nested loop inner join  (cost=25929 rows=9940) (actual time=0.0503..34.3 rows=49988 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=121 rows=9940) (actual time=0.0386..10.6 rows=49988 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=340e-6..356e-6 rows=1 loops=49988)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=720e-6..729e-6 rows=0.199 loops=49988)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=484e-6..499e-6 rows=1 loops=49988)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68223 rows=1) (actual time=149..149 rows=1 loops=1)
    -> Nested loop inner join  (cost=57589 rows=106346) (actual time=73.9..149 rows=19863 loops=1)
        -> Nested loop inner join  (cost=20368 rows=106346) (actual time=0.348..64.9 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0253..0.0565 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7090) (actual time=0.207..4.07 rows=6667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=767e-6..776e-6 rows=0.199 loops=100000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=539e-6..554e-6 rows=1 loops=100000)
```

## 흔한 키워드 / 중간(497쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (50086 is null or r1_0.reservation_id<50086) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=44706 rows=21) (actual time=0.0766..0.227 rows=21 loops=1)
    -> Nested loop inner join  (cost=44706 rows=49628) (actual time=0.0762..0.226 rows=21 loops=1)
        -> Nested loop inner join  (cost=27336 rows=49628) (actual time=0.041..0.103 rows=74 loops=1)
            -> Filter: (r1_0.reservation_id < 50086)  (cost=9967 rows=49628) (actual time=0.0352..0.0509 rows=74 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 50086) (reverse)  (cost=9967 rows=49628) (actual time=0.0341..0.0468 rows=74 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=594e-6..609e-6 rows=1 loops=74)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00157..0.00158 rows=0.284 loops=74)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00129..0.00131 rows=1 loops=74)
```

## 흔한 키워드 / 마지막(993쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 19840,20
```
```
-> Limit/Offset: 20/19840 row(s)  (cost=54041 rows=20) (actual time=143..143 rows=20 loops=1)
    -> Nested loop inner join  (cost=54041 rows=19860) (actual time=0.146..143 rows=19860 loops=1)
        -> Nested loop inner join  (cost=27241 rows=19860) (actual time=0.097..64.3 rows=99985 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=441 rows=19860) (actual time=0.0788..21.6 rows=99985 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=320e-6..336e-6 rows=1 loops=99985)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=700e-6..711e-6 rows=0.199 loops=99985)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=454e-6..469e-6 rows=1 loops=99985)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68223 rows=1) (actual time=149..149 rows=1 loops=1)
    -> Nested loop inner join  (cost=57589 rows=106346) (actual time=79.5..149 rows=19863 loops=1)
        -> Nested loop inner join  (cost=20368 rows=106346) (actual time=0.346..63.6 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.024..0.0458 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7090) (actual time=0.194..4.01 rows=6667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=778e-6..788e-6 rows=0.199 loops=100000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=491e-6..506e-6 rows=1 loops=100000)
```

## 흔한 키워드 / 마지막(993쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (111 is null or r1_0.reservation_id<111) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=99.4 rows=21) (actual time=0.0633..0.252 rows=21 loops=1)
    -> Nested loop inner join  (cost=99.4 rows=110) (actual time=0.0628..0.25 rows=21 loops=1)
        -> Nested loop inner join  (cost=60.9 rows=110) (actual time=0.0302..0.117 rows=100 loops=1)
            -> Filter: (r1_0.reservation_id < 111)  (cost=22.4 rows=110) (actual time=0.0234..0.0547 rows=100 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 111) (reverse)  (cost=22.4 rows=110) (actual time=0.0222..0.0493 rows=100 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.251 rows=1) (actual time=511e-6..526e-6 rows=1 loops=100)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.251 rows=1) (actual time=0.00126..0.00127 rows=0.21 loops=100)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.251 rows=1) (actual time=986e-6..0.001 rows=1 loops=100)
```

## 희귀 키워드 / 첫(1쪽) / offset / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=49632 rows=20) (actual time=29..173 rows=3 loops=1)
    -> Nested loop inner join  (cost=49632 rows=20) (actual time=29..173 rows=3 loops=1)
        -> Nested loop inner join  (cost=24816 rows=20) (actual time=0.0979..82.1 rows=100000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.044 rows=20) (actual time=0.0589..33.3 rows=100000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=379e-6..395e-6 rows=1 loops=100000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=840e-6..840e-6 rows=30e-6 loops=100000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=573e-6..588e-6 rows=1 loops=100000)
```

## 희귀 키워드 / 첫(1쪽) / cursor / status 인덱스 없음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=49632 rows=21) (actual time=31.8..152 rows=3 loops=1)
    -> Nested loop inner join  (cost=49632 rows=21) (actual time=31.8..152 rows=3 loops=1)
        -> Nested loop inner join  (cost=24816 rows=21) (actual time=0.0356..74.4 rows=100000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0462 rows=21) (actual time=0.0241..25.4 rows=100000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=379e-6..395e-6 rows=1 loops=100000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=715e-6..715e-6 rows=30e-6 loops=100000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=459e-6..475e-6 rows=1 loops=100000)
```

## 전체 목록 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=49653 rows=20) (actual time=0.0356..0.0845 rows=20 loops=1)
    -> Nested loop inner join  (cost=49653 rows=20) (actual time=0.0352..0.0834 rows=20 loops=1)
        -> Nested loop inner join  (cost=24826 rows=20) (actual time=0.0305..0.0552 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.044 rows=20) (actual time=0.0211..0.028 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00121..0.00122 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00128..0.0013 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68247 rows=1) (actual time=124..124 rows=1 loops=1)
    -> Nested loop inner join  (cost=57608 rows=106390) (actual time=0.501..121 rows=100000 loops=1)
        -> Nested loop inner join  (cost=20372 rows=106390) (actual time=0.492..63.5 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0331..0.0534 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7093) (actual time=0.209..3.97 rows=6667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=471e-6..488e-6 rows=1 loops=100000)
```

## 전체 목록 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=49653 rows=21) (actual time=0.0681..0.159 rows=21 loops=1)
    -> Nested loop inner join  (cost=49653 rows=21) (actual time=0.0674..0.157 rows=21 loops=1)
        -> Nested loop inner join  (cost=24826 rows=21) (actual time=0.0581..0.103 rows=21 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0462 rows=21) (actual time=0.0392..0.0509 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00228..0.00229 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00247..0.00248 rows=1 loops=21)
```

## 전체 목록 / 첫(1쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=49653 rows=20) (actual time=0.0384..0.0858 rows=20 loops=1)
    -> Nested loop inner join  (cost=49653 rows=20) (actual time=0.0378..0.0846 rows=20 loops=1)
        -> Nested loop inner join  (cost=24826 rows=20) (actual time=0.0329..0.0569 rows=20 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.044 rows=20) (actual time=0.0227..0.0293 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00122..0.00123 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00126..0.00127 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=6.61..6.61 rows=1 loops=1)
```

## 전체 목록 / 중간(2501쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 50000,20
```
```
-> Limit/Offset: 20/50000 row(s)  (cost=62281 rows=20) (actual time=61.5..61.5 rows=20 loops=1)
    -> Nested loop inner join  (cost=62281 rows=50020) (actual time=0.0459..60.5 rows=50020 loops=1)
        -> Nested loop inner join  (cost=32455 rows=50020) (actual time=0.0408..31.1 rows=50020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=2629 rows=50020) (actual time=0.0317..9.97 rows=50020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=320e-6..335e-6 rows=1 loops=50020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=487e-6..502e-6 rows=1 loops=50020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68247 rows=1) (actual time=156..156 rows=1 loops=1)
    -> Nested loop inner join  (cost=57608 rows=106390) (actual time=0.345..153 rows=100000 loops=1)
        -> Nested loop inner join  (cost=20372 rows=106390) (actual time=0.338..81.8 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0248..0.0533 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7093) (actual time=0.302..5.22 rows=6667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=601e-6..617e-6 rows=1 loops=100000)
```

## 전체 목록 / 중간(2501쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (50001 is null or r1_0.reservation_id<50001) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=44724 rows=21) (actual time=0.0406..0.086 rows=21 loops=1)
    -> Nested loop inner join  (cost=44724 rows=49648) (actual time=0.0401..0.0848 rows=21 loops=1)
        -> Nested loop inner join  (cost=27347 rows=49648) (actual time=0.036..0.0563 rows=21 loops=1)
            -> Filter: (r1_0.reservation_id < 50001)  (cost=9971 rows=49648) (actual time=0.0288..0.0323 rows=21 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 50001) (reverse)  (cost=9971 rows=49648) (actual time=0.0278..0.0304 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00101..0.00102 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00123..0.00124 rows=1 loops=21)
```

## 전체 목록 / 중간(2501쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 50000,20
```
```
-> Limit/Offset: 20/50000 row(s)  (cost=62281 rows=20) (actual time=64.7..64.7 rows=20 loops=1)
    -> Nested loop inner join  (cost=62281 rows=50020) (actual time=0.0585..63.7 rows=50020 loops=1)
        -> Nested loop inner join  (cost=32455 rows=50020) (actual time=0.0525..32 rows=50020 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=2629 rows=50020) (actual time=0.0345..10.4 rows=50020 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=317e-6..333e-6 rows=1 loops=50020)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=522e-6..538e-6 rows=1 loops=50020)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=6.62..6.62 rows=1 loops=1)
```

## 전체 목록 / 마지막(5000쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 99980,20
```
```
-> Limit/Offset: 20/99980 row(s)  (actual time=269..269 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 100000 row(s) per chunk  (actual time=263..267 rows=100000 loops=1)
        -> Stream results  (cost=57608 rows=106390) (actual time=0.0989..229 rows=100000 loops=1)
            -> Nested loop inner join  (cost=57608 rows=106390) (actual time=0.0884..166 rows=100000 loops=1)
                -> Nested loop inner join  (cost=20372 rows=106390) (actual time=0.0833..84.6 rows=100000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0173..0.0462 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7093) (actual time=0.0361..5.41 rows=6667 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=705e-6..721e-6 rows=1 loops=100000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68247 rows=1) (actual time=143..143 rows=1 loops=1)
    -> Nested loop inner join  (cost=57608 rows=106390) (actual time=0.323..140 rows=100000 loops=1)
        -> Nested loop inner join  (cost=20372 rows=106390) (actual time=0.317..72.7 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0176..0.0449 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7093) (actual time=0.212..4.59 rows=6667 loops=15)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=566e-6..584e-6 rows=1 loops=100000)
```

## 전체 목록 / 마지막(5000쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (21 is null or r1_0.reservation_id<21) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=18.3 rows=20) (actual time=0.0308..0.184 rows=20 loops=1)
    -> Nested loop inner join  (cost=18.3 rows=20) (actual time=0.0302..0.182 rows=20 loops=1)
        -> Nested loop inner join  (cost=11.3 rows=20) (actual time=0.0253..0.0684 rows=20 loops=1)
            -> Filter: (r1_0.reservation_id < 21)  (cost=4.28 rows=20) (actual time=0.0203..0.0375 rows=20 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 21) (reverse)  (cost=4.28 rows=20) (actual time=0.0192..0.0338 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.255 rows=1) (actual time=0.00135..0.00137 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.255 rows=1) (actual time=0.0055..0.00553 rows=1 loops=20)
```

## 전체 목록 / 마지막(5000쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 99980,20
```
```
-> Limit/Offset: 20/99980 row(s)  (actual time=273..273 rows=20 loops=1)
    -> Sort: r1_0.reservation_id DESC, limit input to 100000 row(s) per chunk  (actual time=266..271 rows=100000 loops=1)
        -> Stream results  (cost=57608 rows=106390) (actual time=0.11..232 rows=100000 loops=1)
            -> Nested loop inner join  (cost=57608 rows=106390) (actual time=0.0982..171 rows=100000 loops=1)
                -> Nested loop inner join  (cost=20372 rows=106390) (actual time=0.093..89.2 rows=100000 loops=1)
                    -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0232..0.0516 rows=15 loops=1)
                    -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7093) (actual time=0.0361..5.52 rows=6667 loops=15)
                -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=703e-6..719e-6 rows=1 loops=100000)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where (null is null or r1_0.status=null)
```
```
-> Count rows in r1_0  (actual time=6.52..6.52 rows=1 loops=1)
```

## 결제 대기 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4004 rows=20) (actual time=0.183..0.238 rows=20 loops=1)
    -> Nested loop inner join  (cost=4004 rows=4194) (actual time=0.182..0.237 rows=20 loops=1)
        -> Nested loop inner join  (cost=2536 rows=4194) (actual time=0.171..0.198 rows=20 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=1068 rows=4194) (actual time=0.0769..0.0835 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.00552..0.00553 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00176..0.00179 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=4423 rows=1) (actual time=8.95..8.95 rows=1 loops=1)
    -> Nested loop inner join  (cost=4004 rows=4194) (actual time=0.337..8.83 rows=4194 loops=1)
        -> Nested loop inner join  (cost=2536 rows=4194) (actual time=0.332..5.65 rows=4194 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=1068 rows=4194) (actual time=0.325..3.84 rows=4194 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=326e-6..341e-6 rows=1 loops=4194)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=643e-6..658e-6 rows=1 loops=4194)
```

## 결제 대기 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=4004 rows=21) (actual time=0.0876..0.134 rows=21 loops=1)
    -> Nested loop inner join  (cost=4004 rows=4194) (actual time=0.087..0.132 rows=21 loops=1)
        -> Nested loop inner join  (cost=2536 rows=4194) (actual time=0.0822..0.103 rows=21 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=1068 rows=4194) (actual time=0.076..0.0806 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=915e-6..930e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00126..0.00128 rows=1 loops=21)
```

## 결제 대기 / 첫(1쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=4004 rows=20) (actual time=0.0973..0.147 rows=20 loops=1)
    -> Nested loop inner join  (cost=4004 rows=4194) (actual time=0.0967..0.145 rows=20 loops=1)
        -> Nested loop inner join  (cost=2536 rows=4194) (actual time=0.0919..0.114 rows=20 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=1068 rows=4194) (actual time=0.0858..0.0906 rows=20 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=0.001..0.00102 rows=1 loops=20)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.0014..0.00142 rows=1 loops=20)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=950 rows=1) (actual time=0.749..0.749 rows=1 loops=1)
    -> Covering index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=530 rows=4194) (actual time=0.0556..0.636 rows=4194 loops=1)
```

## 결제 대기 / 중간(105쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 2080,20
```
```
-> Limit/Offset: 20/2080 row(s)  (cost=4004 rows=20) (actual time=4.76..4.78 rows=20 loops=1)
    -> Nested loop inner join  (cost=4004 rows=4194) (actual time=0.089..4.74 rows=2100 loops=1)
        -> Nested loop inner join  (cost=2536 rows=4194) (actual time=0.0849..3.12 rows=2100 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=1068 rows=4194) (actual time=0.0794..2.09 rows=2100 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=381e-6..397e-6 rows=1 loops=2100)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=663e-6..678e-6 rows=1 loops=2100)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=4423 rows=1) (actual time=9.8..9.8 rows=1 loops=1)
    -> Nested loop inner join  (cost=4004 rows=4194) (actual time=0.354..9.67 rows=4194 loops=1)
        -> Nested loop inner join  (cost=2536 rows=4194) (actual time=0.35..5.75 rows=4194 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=1068 rows=4194) (actual time=0.344..3.85 rows=4194 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=343e-6..359e-6 rows=1 loops=4194)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=824e-6..841e-6 rows=1 loops=4194)
```

## 결제 대기 / 중간(105쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (96525 is null or r1_0.reservation_id<96525) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=2431 rows=21) (actual time=0.09..0.13 rows=21 loops=1)
    -> Nested loop inner join  (cost=2431 rows=2114) (actual time=0.0892..0.129 rows=21 loops=1)
        -> Nested loop inner join  (cost=1691 rows=2114) (actual time=0.0847..0.102 rows=21 loops=1)
            -> Index range scan on r1_0 using idx_reservation_status_id over (status = 'waiting_payment' AND reservation_id < 96525) (reverse), with index condition: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 96525))  (cost=952 rows=2114) (actual time=0.0788..0.0826 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=767e-6..781e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00116..0.00118 rows=1 loops=21)
```

## 결제 대기 / 중간(105쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 2080,20
```
```
-> Limit/Offset: 20/2080 row(s)  (cost=4004 rows=20) (actual time=4.5..4.53 rows=20 loops=1)
    -> Nested loop inner join  (cost=4004 rows=4194) (actual time=0.0916..4.49 rows=2100 loops=1)
        -> Nested loop inner join  (cost=2536 rows=4194) (actual time=0.0869..2.91 rows=2100 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=1068 rows=4194) (actual time=0.0812..1.99 rows=2100 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=332e-6..348e-6 rows=1 loops=2100)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=644e-6..659e-6 rows=1 loops=2100)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=950 rows=1) (actual time=0.717..0.717 rows=1 loops=1)
    -> Covering index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=530 rows=4194) (actual time=0.0617..0.606 rows=4194 loops=1)
```

## 결제 대기 / 마지막(209쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 4160,20
```
```
-> Limit/Offset: 20/4160 row(s)  (cost=4004 rows=20) (actual time=9.87..9.94 rows=20 loops=1)
    -> Nested loop inner join  (cost=4004 rows=4194) (actual time=0.0915..9.84 rows=4180 loops=1)
        -> Nested loop inner join  (cost=2536 rows=4194) (actual time=0.0865..6.44 rows=4180 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=1068 rows=4194) (actual time=0.0799..4.49 rows=4180 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=350e-6..367e-6 rows=1 loops=4180)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=702e-6..719e-6 rows=1 loops=4180)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=4423 rows=1) (actual time=8.32..8.32 rows=1 loops=1)
    -> Nested loop inner join  (cost=4004 rows=4194) (actual time=0.339..8.21 rows=4194 loops=1)
        -> Nested loop inner join  (cost=2536 rows=4194) (actual time=0.334..5.24 rows=4194 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=1068 rows=4194) (actual time=0.327..3.48 rows=4194 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=314e-6..329e-6 rows=1 loops=4194)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=595e-6..619e-6 rows=1 loops=4194)
```

## 결제 대기 / 마지막(209쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') and (null is null or null='' or u1_0.user_name like concat('%',null,'%') escape '' or p1_0.program_title like concat('%',null,'%') escape '' or r1_0.reservation_no like concat('%',null,'%') escape '') and (1969 is null or r1_0.reservation_id<1969) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=39.4 rows=21) (actual time=0.0435..0.125 rows=21 loops=1)
    -> Nested loop inner join  (cost=39.4 rows=34) (actual time=0.043..0.124 rows=21 loops=1)
        -> Nested loop inner join  (cost=27.5 rows=34) (actual time=0.0379..0.0888 rows=21 loops=1)
            -> Index range scan on r1_0 using idx_reservation_status_id over (status = 'waiting_payment' AND reservation_id < 1969) (reverse), with index condition: ((r1_0.`status` = 'waiting_payment') and (r1_0.reservation_id < 1969))  (cost=15.6 rows=34) (actual time=0.0318..0.0656 rows=21 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.253 rows=1) (actual time=950e-6..965e-6 rows=1 loops=21)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.253 rows=1) (actual time=0.00153..0.00155 rows=1 loops=21)
```

## 결제 대기 / 마지막(209쪽) / countNoJoin / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where ('waiting_payment' is null or r1_0.status='waiting_payment') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 4160,20
```
```
-> Limit/Offset: 20/4160 row(s)  (cost=4004 rows=20) (actual time=8.35..8.4 rows=20 loops=1)
    -> Nested loop inner join  (cost=4004 rows=4194) (actual time=0.0985..8.32 rows=4180 loops=1)
        -> Nested loop inner join  (cost=2536 rows=4194) (actual time=0.0936..5.55 rows=4180 loops=1)
            -> Index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment') (reverse)  (cost=1068 rows=4194) (actual time=0.0873..3.76 rows=4180 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=321e-6..335e-6 rows=1 loops=4180)
        -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=561e-6..577e-6 rows=1 loops=4180)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 where ('waiting_payment' is null or r1_0.status='waiting_payment')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=950 rows=1) (actual time=0.768..0.768 rows=1 loops=1)
    -> Covering index lookup on r1_0 using idx_reservation_status_id (status='waiting_payment')  (cost=530 rows=4194) (actual time=0.0568..0.66 rows=4194 loops=1)
```

## 흔한 키워드 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=49653 rows=20) (actual time=0.156..0.48 rows=20 loops=1)
    -> Nested loop inner join  (cost=49653 rows=20) (actual time=0.155..0.479 rows=20 loops=1)
        -> Nested loop inner join  (cost=24826 rows=20) (actual time=0.101..0.234 rows=139 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.044 rows=20) (actual time=0.0639..0.11 rows=139 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=709e-6..725e-6 rows=1 loops=139)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00168..0.00169 rows=0.144 loops=139)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.0014..0.00141 rows=1 loops=139)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68247 rows=1) (actual time=139..139 rows=1 loops=1)
    -> Nested loop inner join  (cost=57608 rows=106390) (actual time=74.7..139 rows=19863 loops=1)
        -> Nested loop inner join  (cost=20372 rows=106390) (actual time=0.387..64.8 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0207..0.0373 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7093) (actual time=0.195..4.1 rows=6667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=667e-6..677e-6 rows=0.199 loops=100000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=448e-6..463e-6 rows=1 loops=100000)
```

## 흔한 키워드 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=49653 rows=21) (actual time=0.0814..0.388 rows=21 loops=1)
    -> Nested loop inner join  (cost=49653 rows=21) (actual time=0.0808..0.387 rows=21 loops=1)
        -> Nested loop inner join  (cost=24826 rows=21) (actual time=0.0424..0.175 rows=143 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0462 rows=21) (actual time=0.0295..0.0761 rows=143 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=577e-6..592e-6 rows=1 loops=143)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00141..0.00142 rows=0.147 loops=143)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=0.00114..0.00115 rows=1 loops=143)
```

## 흔한 키워드 / 중간(497쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 9920,20
```
```
-> Limit/Offset: 20/9920 row(s)  (cost=51758 rows=20) (actual time=72.6..72.7 rows=20 loops=1)
    -> Nested loop inner join  (cost=51758 rows=9940) (actual time=0.0878..72.4 rows=9940 loops=1)
        -> Nested loop inner join  (cost=25939 rows=9940) (actual time=0.0533..33.1 rows=49988 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=121 rows=9940) (actual time=0.0411..11.5 rows=49988 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=325e-6..341e-6 rows=1 loops=49988)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=697e-6..707e-6 rows=0.199 loops=49988)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=451e-6..466e-6 rows=1 loops=49988)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68247 rows=1) (actual time=141..141 rows=1 loops=1)
    -> Nested loop inner join  (cost=57608 rows=106390) (actual time=70.8..140 rows=19863 loops=1)
        -> Nested loop inner join  (cost=20372 rows=106390) (actual time=0.312..65.1 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.021..0.0367 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7093) (actual time=0.192..4.11 rows=6667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=681e-6..690e-6 rows=0.199 loops=100000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=456e-6..471e-6 rows=1 loops=100000)
```

## 흔한 키워드 / 중간(497쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (50086 is null or r1_0.reservation_id<50086) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=44724 rows=21) (actual time=0.0729..0.198 rows=21 loops=1)
    -> Nested loop inner join  (cost=44724 rows=49648) (actual time=0.0723..0.196 rows=21 loops=1)
        -> Nested loop inner join  (cost=27347 rows=49648) (actual time=0.0423..0.0993 rows=74 loops=1)
            -> Filter: (r1_0.reservation_id < 50086)  (cost=9971 rows=49648) (actual time=0.0375..0.0527 rows=74 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 50086) (reverse)  (cost=9971 rows=49648) (actual time=0.0365..0.0487 rows=74 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=520e-6..535e-6 rows=1 loops=74)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=0.00123..0.00124 rows=0.284 loops=74)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=966e-6..981e-6 rows=1 loops=74)
```

## 흔한 키워드 / 마지막(993쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 19840,20
```
```
-> Limit/Offset: 20/19840 row(s)  (cost=54061 rows=20) (actual time=149..150 rows=20 loops=1)
    -> Nested loop inner join  (cost=54061 rows=19860) (actual time=0.085..149 rows=19860 loops=1)
        -> Nested loop inner join  (cost=27251 rows=19860) (actual time=0.0519..65.7 rows=99985 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=440 rows=19860) (actual time=0.0405..22 rows=99985 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=332e-6..347e-6 rows=1 loops=99985)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=757e-6..767e-6 rows=0.199 loops=99985)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=503e-6..518e-6 rows=1 loops=99985)
```

```sql
select count(r1_0.reservation_id) from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '')
```
```
-> Aggregate: count(r1_0.reservation_id)  (cost=68247 rows=1) (actual time=135..135 rows=1 loops=1)
    -> Nested loop inner join  (cost=57608 rows=106390) (actual time=69.8..135 rows=19863 loops=1)
        -> Nested loop inner join  (cost=20372 rows=106390) (actual time=0.334..60.6 rows=100000 loops=1)
            -> Table scan on p1_0  (cost=1.75 rows=15) (actual time=0.0249..0.0427 rows=15 loops=1)
            -> Index lookup on r1_0 using fk_reservation_programid (program_id=p1_0.program_id)  (cost=696 rows=7093) (actual time=0.187..3.81 rows=6667 loops=15)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.25 rows=1) (actual time=670e-6..680e-6 rows=0.199 loops=100000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=447e-6..462e-6 rows=1 loops=100000)
```

## 흔한 키워드 / 마지막(993쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('제주' is null or '제주'='' or u1_0.user_name like concat('%','제주','%') escape '' or p1_0.program_title like concat('%','제주','%') escape '' or r1_0.reservation_no like concat('%','제주','%') escape '') and (111 is null or r1_0.reservation_id<111) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=99.4 rows=21) (actual time=0.108..0.359 rows=21 loops=1)
    -> Nested loop inner join  (cost=99.4 rows=110) (actual time=0.107..0.358 rows=21 loops=1)
        -> Nested loop inner join  (cost=60.9 rows=110) (actual time=0.0541..0.158 rows=100 loops=1)
            -> Filter: (r1_0.reservation_id < 111)  (cost=22.4 rows=110) (actual time=0.0415..0.076 rows=100 loops=1)
                -> Index range scan on r1_0 using PRIMARY over (reservation_id < 111) (reverse)  (cost=22.4 rows=110) (actual time=0.0398..0.0701 rows=100 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.251 rows=1) (actual time=702e-6..717e-6 rows=1 loops=100)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','제주','%')) escape '') or (p1_0.program_title like <cache>(concat('%','제주','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','제주','%')) escape ''))  (cost=0.251 rows=1) (actual time=0.00192..0.00193 rows=0.21 loops=100)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.251 rows=1) (actual time=0.00164..0.00165 rows=1 loops=100)
```

## 희귀 키워드 / 첫(1쪽) / offset / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') order by r1_0.reservation_id desc,r1_0.reservation_id desc limit 20
```
```
-> Limit: 20 row(s)  (cost=49653 rows=20) (actual time=34.4..147 rows=3 loops=1)
    -> Nested loop inner join  (cost=49653 rows=20) (actual time=34.4..147 rows=3 loops=1)
        -> Nested loop inner join  (cost=24826 rows=20) (actual time=0.0405..68.6 rows=100000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.044 rows=20) (actual time=0.0281..24.2 rows=100000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=342e-6..357e-6 rows=1 loops=100000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=733e-6..733e-6 rows=30e-6 loops=100000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=478e-6..493e-6 rows=1 loops=100000)
```

## 희귀 키워드 / 첫(1쪽) / cursor / status 인덱스 있음

```sql
select r1_0.reservation_id,r1_0.reservation_no,p1_0.program_title,u1_0.user_name,r1_0.status,r1_0.created_date from tb_reservation r1_0 join tb_users u1_0 on u1_0.user_id=r1_0.user_id join tb_program p1_0 on p1_0.program_id=r1_0.program_id where (null is null or r1_0.status=null) and ('남궁보람' is null or '남궁보람'='' or u1_0.user_name like concat('%','남궁보람','%') escape '' or p1_0.program_title like concat('%','남궁보람','%') escape '' or r1_0.reservation_no like concat('%','남궁보람','%') escape '') and (null is null or r1_0.reservation_id<null) and (null is null or r1_0.start_date>=null) and (null is null or r1_0.start_date<null) order by r1_0.reservation_id desc limit 21
```
```
-> Limit: 21 row(s)  (cost=49653 rows=21) (actual time=28.7..146 rows=3 loops=1)
    -> Nested loop inner join  (cost=49653 rows=21) (actual time=28.7..146 rows=3 loops=1)
        -> Nested loop inner join  (cost=24826 rows=21) (actual time=0.0317..72.1 rows=100000 loops=1)
            -> Index scan on r1_0 using PRIMARY (reverse)  (cost=0.0462 rows=21) (actual time=0.022..26.4 rows=100000 loops=1)
            -> Single-row index lookup on p1_0 using PRIMARY (program_id=r1_0.program_id)  (cost=0.25 rows=1) (actual time=312e-6..327e-6 rows=1 loops=100000)
        -> Filter: ((u1_0.user_name like <cache>(concat('%','남궁보람','%')) escape '') or (p1_0.program_title like <cache>(concat('%','남궁보람','%')) escape '') or (r1_0.reservation_no like <cache>(concat('%','남궁보람','%')) escape ''))  (cost=0.25 rows=1) (actual time=682e-6..682e-6 rows=30e-6 loops=100000)
            -> Single-row index lookup on u1_0 using PRIMARY (user_id=r1_0.user_id)  (cost=0.25 rows=1) (actual time=422e-6..437e-6 rows=1 loops=100000)
```
