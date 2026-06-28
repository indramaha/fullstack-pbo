package com.ironbase.config;

import com.fasterxml.jackson.datatype.hibernate6.Hibernate6Module;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Konfigurasi Jackson untuk menangani Hibernate lazy-proxy.
 *
 * Dengan mendaftarkan Hibernate6Module sebagai @Bean, Spring Boot
 * secara otomatis menambahkannya ke ObjectMapper yang sudah dikonfigurasi
 * (termasuk JavaTimeModule, camelCase naming, dsb.).
 * Ini memastikan lazy-proxy yang belum di-load di-serialize sebagai null
 * alih-alih melempar HttpMessageNotWritableException.
 */
@Configuration
public class JacksonConfig {

    @Bean
    public Hibernate6Module hibernate6Module() {
        Hibernate6Module module = new Hibernate6Module();
        // Jangan paksa lazy-load; serialize sebagai null jika belum di-load
        module.disable(Hibernate6Module.Feature.USE_TRANSIENT_ANNOTATION);
        return module;
    }
}
