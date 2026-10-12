package com.example.crud;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Classe principal da aplicação.
 *
 * A anotação @SpringBootApplication já engloba três outras anotações importantes:
 * - @Configuration: permite definir beans nesta classe, se necessário;
 * - @EnableAutoConfiguration: o Spring Boot configura automaticamente tudo que
 *   detecta no classpath (Web, JPA, MongoDB, Security, etc.);
 * - @ComponentScan: escaneia o pacote "com.example.crud" (e subpacotes) em busca
 *   de @Component, @Service, @Repository, @Controller, etc.
 */
@SpringBootApplication
public class CrudApplication {

    public static void main(String[] args) {
        // Sobe o servidor embutido (Tomcat) e inicializa todo o contexto do Spring.
        SpringApplication.run(CrudApplication.class, args);
    }
}
