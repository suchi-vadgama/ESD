
package com.esd.course_management.security;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.OAuth2Error;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserRequest;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.oauth2.core.oidc.user.DefaultOidcUser;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class GoogleOidcUserService {

    private final OidcUserService delegate = new OidcUserService();

    public OidcUser loadUser(OidcUserRequest userRequest) {

        // Get verified user information from Google
        OidcUser oidcUser = delegate.loadUser(userRequest);

        String email = oidcUser.getEmail();

        // Reject accounts without a verified email
        if (email == null || !Boolean.TRUE.equals(oidcUser.getEmailVerified())) {
            throw new OAuth2AuthenticationException(
                    new OAuth2Error("access_denied"),
                    "Google account email is missing or not verified"
            );
        }

        // Assign application role based on email
        String role;

        if ("suchivadgama@gmail.com".equalsIgnoreCase(email)) {
            role = "ROLE_ADMIN";

        } else if ("vadgamasuchia@gmail.com".equalsIgnoreCase(email)) {
            role = "ROLE_USER";

        } else {
            throw new OAuth2AuthenticationException(
                    new OAuth2Error("access_denied"),
                    "This Google account is not authorized for this application"
            );
        }

        // Preserve Google's existing authorities and add our application role
        List<GrantedAuthority> authorities =
                new ArrayList<>(oidcUser.getAuthorities());

        authorities.add(new SimpleGrantedAuthority(role));

        return new DefaultOidcUser(
                authorities,
                oidcUser.getIdToken(),
                oidcUser.getUserInfo(),
                "email"
        );
    }
}
