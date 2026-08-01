package com.careerai.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;

public class test {
    @GetMapping("/test")
public String test() {
    return "User Controller Working";
}
}
