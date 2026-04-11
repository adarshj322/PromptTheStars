package com.promptthestars.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@Entity
@Table(name = "user_profiles")
public class UserProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    
    // Master astrological configurations
    private LocalDate dob;
    
    private LocalTime tob;
    
    private Double latitude;
    
    private Double longitude;
    
    // Deviation from entered to true birth time (in minutes)
    // Used by the background process to dynamically correct the timeline.
    private Integer deviationMeterMinutes = 0;
}
