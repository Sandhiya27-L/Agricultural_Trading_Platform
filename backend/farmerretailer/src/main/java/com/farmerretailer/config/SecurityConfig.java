package com.farmerretailer.config;

import com.farmerretailer.security.CustomAuthenticationEntryPoint;
import com.farmerretailer.security.JwtAuthenticationFilter;
import com.farmerretailer.service.FarmerDetailsService;
import com.farmerretailer.service.RetailerDetailsService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.security.authorization.AuthorizationDecision;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpMethod;



import java.util.List;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtFilter;
    private final CustomAuthenticationEntryPoint entryPoint;
    private final FarmerDetailsService farmerDetailsService;
    private final RetailerDetailsService retailerDetailsService;

    public SecurityConfig(
            JwtAuthenticationFilter jwtFilter,
            CustomAuthenticationEntryPoint entryPoint,
            FarmerDetailsService farmerDetailsService,
            RetailerDetailsService retailerDetailsService
    ) {
        this.jwtFilter = jwtFilter;
        this.entryPoint = entryPoint;
        this.farmerDetailsService = farmerDetailsService;
        this.retailerDetailsService = retailerDetailsService;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
                .csrf(csrf -> csrf.disable())
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .authenticationManager(authenticationManager())

                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(
                                "/auth/register/**",
                                "/auth/login/**",
                                "/uploads/**",
                                "/farmers/**",
                                "/retailers/**",
                                "/auth/**",
                                "/orders/**"
                        ).permitAll()
                        .requestMatchers(HttpMethod.PUT, "/orders/*/rating").hasRole("RETAILER")
                        .requestMatchers("/orders/farmer/**").hasRole("FARMER")
                        .requestMatchers("/orders/**").hasRole("RETAILER")
                        .requestMatchers(HttpMethod.GET, "/orders/retailer/**").hasRole("RETAILER")
                        .requestMatchers(HttpMethod.PUT, "/orders/*/rating").hasRole("RETAILER")
                        .requestMatchers(HttpMethod.GET, "/orders/farmer/**").hasRole("FARMER")
                        .requestMatchers(HttpMethod.GET, "/feedback/retailer/**").hasRole("RETAILER")
                        .requestMatchers(HttpMethod.GET, "/feedback/farmer/**").hasRole("FARMER")
                        .requestMatchers("/api/notifications/**").permitAll()
                        .requestMatchers("/admin/**").access((authentication, context) -> {
                            String token = context.getRequest().getHeader("Authorization");
                            boolean allowed = token != null && token.equals("Bearer admin-token");
                            return new AuthorizationDecision(allowed); // true = permit, false = deny
                        })
                        .requestMatchers("/api/documents/admin/**").access((authentication, context) -> {
                            String token = context.getRequest().getHeader("Authorization");
                            boolean allowed = token != null && token.equals("Bearer admin-token");
                            return new AuthorizationDecision(allowed); // true = permit, false = deny
                        })
                        .requestMatchers("/api/support/admin/**").access((authentication, context) -> {
                            String token = context.getRequest().getHeader("Authorization");
                            boolean allowed = token != null && token.equals("Bearer admin-token");
                            return new AuthorizationDecision(allowed);
                        })


                        .anyRequest().authenticated()
                )
                .exceptionHandling(ex ->
                        ex.authenticationEntryPoint(entryPoint)
                );



        http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }


    // 🔐 Password encoder
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // 👨‍🌾 Farmer authentication provider
    @Bean
    public DaoAuthenticationProvider farmerAuthProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(farmerDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    // 🏪 Retailer authentication provider
    @Bean
    public DaoAuthenticationProvider retailerAuthProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(retailerDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    // 🔑 AuthenticationManager (Farmer + Retailer)
    @Bean
    public AuthenticationManager authenticationManager() {
        return new ProviderManager(
                List.of(
                        farmerAuthProvider(),
                        retailerAuthProvider()
                )
        );
    }

    // CORS CONFIGURATION (Frontend Connection)
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:3000")); // React
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);

        return source;
    }
}
