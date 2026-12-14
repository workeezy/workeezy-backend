package com.together.workeezy.reservation.repository;

import com.together.workeezy.reservation.domain.Reservation;
import com.together.workeezy.reservation.dto.AdminReservationListDto;
import com.together.workeezy.reservation.enums.ReservationStatus;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;

// 측정용: 목록 쿼리는 기존 Offset과 같고, Count 쿼리에서만 JOIN을 뺀 버전 (키워드 없는 조회 전용)
public interface MeasureRepository extends Repository<Reservation, Long> {
    @Query(value = """
select new com.together.workeezy.reservation.dto.AdminReservationListDto(
    r.id, r.reservationNo, p.title, u.userName, r.status, r.createdDate)
from Reservation r
join r.user u
join r.program p
where (:status is null or r.status = :status)
order by r.id desc
""", countQuery = """
select count(r.id) from Reservation r where (:status is null or r.status = :status)
""")
    Page<AdminReservationListDto> findCountNoJoin(@Param("status") ReservationStatus status, Pageable pageable);
}
