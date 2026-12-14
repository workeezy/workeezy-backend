package com.together.workeezy.reservation.controller;

import com.together.workeezy.reservation.dto.AdminReservationListDto;
import com.together.workeezy.reservation.enums.ReservationStatus;
import com.together.workeezy.reservation.repository.MeasureRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/measure")
@RequiredArgsConstructor
public class MeasureController {
    private final MeasureRepository repository;

    @GetMapping("/count-no-join")
    public Page<AdminReservationListDto> list(@RequestParam(defaultValue = "0") int page,
                                              @RequestParam(required = false) ReservationStatus status) {
        return repository.findCountNoJoin(status, PageRequest.of(page, 20, Sort.by("id").descending()));
    }
}
