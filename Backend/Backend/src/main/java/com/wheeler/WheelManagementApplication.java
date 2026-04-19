package com.wheeler;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class WheelManagementApplication {

	public static void main(String[] args) {
		SpringApplication.run(WheelManagementApplication.class, args);
	}

}
