package com.todoapi;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * @SpringBootApplication = 3 anotações em uma:
 * - @Configuration: essa classe pode definir beans
 * - @EnableAutoConfiguration: liga a "mágica" do Spring Boot (configura
 *   o Tomcat, o JPA, o Security, etc, baseado nas dependências do pom.xml)
 * - @ComponentScan: escaneia o pacote com.todoapi e registra
 *   automaticamente tudo marcado com @Component, @Service, @Repository,
 *   @Controller...
 */
@SpringBootApplication
public class TodoApiApplication {
    public static void main(String[] args) {
        SpringApplication.run(TodoApiApplication.class, args);
    }
}
