package com.example.crud.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.function.Function;

/**
 * Serviço responsável por TUDO relacionado a tokens JWT:
 * - Gerar um token novo depois do login;
 * - Extrair informações de um token (ex: email/username);
 * - Validar se um token ainda é válido (assinatura correta + não expirado).
 *
 * JWT (JSON Web Token) é um "crachá digital": depois que o usuário faz login
 * uma vez, ele recebe esse token e passa a usá-lo em cada requisição (no
 * cabeçalho "Authorization: Bearer <token>") em vez de enviar usuário/senha
 * toda hora. O token é assinado digitalmente, então o servidor consegue
 * confirmar que ele não foi adulterado.
 */
@Service
public class JwtService {

    // Chave secreta usada para ASSINAR e VALIDAR os tokens.
    // Em produção, NUNCA deixe isso fixo no código — vem de variável de ambiente.
    @Value("${jwt.secret}")
    private String secret;

    // Tempo de expiração do token, em milissegundos (ex: 86400000 = 24h)
    @Value("${jwt.expiration}")
    private long expirationMs;

    /** Gera um novo token JWT para o usuário autenticado. */
    public String gerarToken(UserDetails userDetails) {
        Date agora = new Date();
        Date expiracao = new Date(agora.getTime() + expirationMs);

        return Jwts.builder()
                .subject(userDetails.getUsername()) // "sub" = email do usuário
                .issuedAt(agora)                     // "iat" = quando foi criado
                .expiration(expiracao)               // "exp" = quando expira
                // A partir da chave (256 bits), o próprio JJWT já escolhe o algoritmo HS256
                .signWith(getChaveAssinatura())
                .compact();
    }

    /** Extrai o e-mail (username) contido dentro do token. */
    public String extrairEmail(String token) {
        return extrairClaim(token, Claims::getSubject);
    }

    /** Verifica se o token é válido para o usuário informado (assinatura ok + não expirado). */
    public boolean tokenValido(String token, UserDetails userDetails) {
        final String email = extrairEmail(token);
        return email.equals(userDetails.getUsername()) && !tokenExpirado(token);
    }

    private boolean tokenExpirado(String token) {
        return extrairClaim(token, Claims::getExpiration).before(new Date());
    }

    private <T> T extrairClaim(String token, Function<Claims, T> resolver) {
        Claims claims = Jwts.parser()
                .verifyWith(getChaveAssinatura())
                .build()
                .parseSignedClaims(token)
                .getPayload();
        return resolver.apply(claims);
    }

    /** Converte a string secreta (Base64 ou texto puro) em uma SecretKey utilizável pelo JJWT. */
    private SecretKey getChaveAssinatura() {
        // Para simplificar, tratamos o segredo como texto puro convertido em bytes.
        // Recomenda-se que "jwt.secret" tenha pelo menos 32 caracteres (256 bits).
        byte[] keyBytes = secret.getBytes();
        return Keys.hmacShaKeyFor(keyBytes);
    }
}
