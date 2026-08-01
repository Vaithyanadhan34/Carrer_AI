package com.careerai.backend.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.careerai.backend.dto.CareerRequest;
import com.careerai.backend.dto.CareerResponse;
import com.careerai.backend.util.JobRoleSkills;

@Service
public class CareerService {

    public List<CareerResponse> findMatches(CareerRequest request) {

        List<CareerResponse> responses = new ArrayList<>();

        for (Map.Entry<String, List<String>> entry : JobRoleSkills.ROLE_SKILLS.entrySet()) {

            String role = entry.getKey();
            List<String> requiredSkills = entry.getValue();

            List<String> matchedSkills = new ArrayList<>();

            for (String skill : request.getSkills()) {

                for (String required : requiredSkills) {

                    if (skill.equalsIgnoreCase(required)) {
                        matchedSkills.add(required);
                    }

                }

            }

            int percentage = (matchedSkills.size() * 100) / requiredSkills.size();

            CareerResponse response = new CareerResponse();

            response.setRoleName(role);
            response.setMatchPercentage(percentage);
            response.setMatchedSkills(matchedSkills);

            responses.add(response);

        }

        Collections.sort(responses, Comparator.comparingInt(CareerResponse::getMatchPercentage).reversed());

        return responses;

    }

}