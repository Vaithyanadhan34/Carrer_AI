package com.careerai.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.careerai.backend.dto.CareerRequest;
import com.careerai.backend.dto.CareerResponse;
import com.careerai.backend.service.CareerService;

@RestController
@RequestMapping("/api/career")
@CrossOrigin(origins = "http://localhost:5173")
public class CareerController {

    @Autowired
    private CareerService careerService;

    @PostMapping("/match")
    public List<CareerResponse> getCareerMatches(
            @RequestBody CareerRequest request) {

        return careerService.findMatches(request);

    }

}