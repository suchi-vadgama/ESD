
package com.esd.course_management.security;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;
import org.springframework.security.web.csrf.CsrfTokenRequestAttributeHandler;
import jakarta.servlet.http.HttpServletResponse;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final GoogleOidcUserService googleOidcUserService;

    public SecurityConfig(GoogleOidcUserService googleOidcUserService) {
        this.googleOidcUserService = googleOidcUserService;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .csrf(csrf -> csrf
                .csrfTokenRepository(CookieCsrfTokenRepository.withHttpOnlyFalse())
                .csrfTokenRequestHandler(new CsrfTokenRequestAttributeHandler())
            )
            .authorizeHttpRequests(auth -> auth

                // Public pages
                .requestMatchers("/error").permitAll()
                .requestMatchers("/").authenticated()

                // Both Admin and Normal User can view courses
                .requestMatchers(HttpMethod.GET, "/api/courses/**")
                .hasAnyRole("ADMIN", "USER")

                // Only Admin can create courses
                .requestMatchers(HttpMethod.POST, "/api/courses/**")
                .hasRole("ADMIN")

                // Only Admin can update courses
                .requestMatchers(HttpMethod.PUT, "/api/courses/**")
                .hasRole("ADMIN")

                // Only Admin can partially update courses
                .requestMatchers(HttpMethod.PATCH, "/api/courses/**")
                .hasRole("ADMIN")

                // Only Admin can delete courses
                .requestMatchers(HttpMethod.DELETE, "/api/courses/**")
                .hasRole("ADMIN")

                .requestMatchers("/api/admin/**").hasRole("ADMIN")

                // Everything else requires authentication
                .anyRequest().authenticated()
            )

            .oauth2Login(oauth -> oauth
                .defaultSuccessUrl("http://localhost:5173/", true)
                .userInfoEndpoint(userInfo -> userInfo
                    .oidcUserService(googleOidcUserService::loadUser)
                )
            )

            .logout(logout -> logout
                .logoutSuccessHandler((request, response, authentication) ->
                    response.setStatus(HttpServletResponse.SC_OK)
                )
                .permitAll()
            );

        return http.build();
    }
}
