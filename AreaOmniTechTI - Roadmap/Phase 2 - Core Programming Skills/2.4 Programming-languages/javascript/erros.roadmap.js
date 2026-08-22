"use strict";
/**
 * Erros.roadmap.js — módulo único de erros para o domínio de usuários
 *
 * Objetivos:
 *  - Centralizar códigos, mensagens e HTTP status dos erros de "users".
 *  - Oferecer fábricas (static) para criar erros padronizados.
 *  - Oferecer um middleware Express para tratamento uniforme.
 *  - Permitir i18n simples (pt-BR e en-US) sem dependências externas.
 *  - Incluir utilitários/asserts para regras comuns de usuários.
 *
 * Uso básico:
 *  const { UserError, handleErrors, UserErrorCodes } = require("./Erros.roadmap");
 *  
 *  router.get("/users/:id", async (req, res, next) => {
 *    try {
 *      const user = await findUserById(req.params.id);
 *      if (!user) throw UserError.notFound(req.params.id);
 *      res.json(user);
 *    } catch (err) { next(err); }
 *  });
 *
 *  app.use(handleErrors());
 */

/** @typedef {import('http').IncomingHttpHeaders} IncomingHttpHeaders */

// Tabela de status HTTP mínima para evitar dependências
const HttpStatus = Object.freeze({
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  TOO_MANY_REQUESTS: 429,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
});

/**
 * Códigos de erro canônicos para o domínio de usuários
 */
const UserErrorCodes = Object.freeze({
  VALIDATION_FAILED: "USR_VALIDATION_FAILED",
  DUPLICATE_EMAIL: "USR_DUPLICATE_EMAIL",
  DUPLICATE_USERNAME: "USR_DUPLICATE_USERNAME",
  NOT_FOUND: "USR_NOT_FOUND",
  INVALID_CREDENTIALS: "USR_INVALID_CREDENTIALS",
  UNAUTHORIZED: "USR_UNAUTHORIZED",
  FORBIDDEN: "USR_FORBIDDEN",
  PASSWORD_WEAK: "USR_PASSWORD_WEAK",
  EMAIL_NOT_VERIFIED: "USR_EMAIL_NOT_VERIFIED",
  RATE_LIMITED: "USR_RATE_LIMITED",
  STATE_CONFLICT: "USR_STATE_CONFLICT",
  PROFILE_INCOMPLETE: "USR_PROFILE_INCOMPLETE",
});

/**
 * Mensagens i18n: pt-BR e en-US
 */
const MESSAGES = Object.freeze({
  "pt-BR": {
    [UserErrorCodes.VALIDATION_FAILED]: "Dados inválidos para usuário.",
    [UserErrorCodes.DUPLICATE_EMAIL]: "E-mail já cadastrado.",
    [UserErrorCodes.DUPLICATE_USERNAME]: "Nome de usuário já em uso.",
    [UserErrorCodes.NOT_FOUND]: "Usuário não encontrado.",
    [UserErrorCodes.INVALID_CREDENTIALS]: "Credenciais inválidas.",
    [UserErrorCodes.UNAUTHORIZED]: "Não autenticado.",
    [UserErrorCodes.FORBIDDEN]: "Sem permissão para executar esta ação.",
    [UserErrorCodes.PASSWORD_WEAK]: "A senha não atende aos requisitos mínimos.",
    [UserErrorCodes.EMAIL_NOT_VERIFIED]: "E-mail não verificado.",
    [UserErrorCodes.RATE_LIMITED]: "Muitas tentativas. Tente novamente mais tarde.",
    [UserErrorCodes.STATE_CONFLICT]: "O estado atual do usuário impede esta operação.",
    [UserErrorCodes.PROFILE_INCOMPLETE]: "Perfil incompleto. Atualize seus dados.",
  },
  "en-US": {
    [UserErrorCodes.VALIDATION_FAILED]: "Invalid user data.",
    [UserErrorCodes.DUPLICATE_EMAIL]: "Email already registered.",
    [UserErrorCodes.DUPLICATE_USERNAME]: "Username is already taken.",
    [UserErrorCodes.NOT_FOUND]: "User not found.",
    [UserErrorCodes.INVALID_CREDENTIALS]: "Invalid credentials.",
    [UserErrorCodes.UNAUTHORIZED]: "Not authenticated.",
    [UserErrorCodes.FORBIDDEN]: "You do not have permission to perform this action.",
    [UserErrorCodes.PASSWORD_WEAK]: "Password does not meet minimum requirements.",
    [UserErrorCodes.EMAIL_NOT_VERIFIED]: "Email not verified.",
    [UserErrorCodes.RATE_LIMITED]: "Too many attempts. Please try again later.",
    [UserErrorCodes.STATE_CONFLICT]: "User's current state prevents this operation.",
    [UserErrorCodes.PROFILE_INCOMPLETE]: "Profile incomplete. Please update your information.",
  },
});

/**
 * Mapa padrão de código → status HTTP
 */
const DEFAULT_STATUS = Object.freeze({
  [UserErrorCodes.VALIDATION_FAILED]: HttpStatus.UNPROCESSABLE_ENTITY,
  [UserErrorCodes.DUPLICATE_EMAIL]: HttpStatus.CONFLICT,
  [UserErrorCodes.DUPLICATE_USERNAME]: HttpStatus.CONFLICT,
  [UserErrorCodes.NOT_FOUND]: HttpStatus.NOT_FOUND,
  [UserErrorCodes.INVALID_CREDENTIALS]: HttpStatus.UNAUTHORIZED,
  [UserErrorCodes.UNAUTHORIZED]: HttpStatus.UNAUTHORIZED,
  [UserErrorCodes.FORBIDDEN]: HttpStatus.FORBIDDEN,
  [UserErrorCodes.PASSWORD_WEAK]: HttpStatus.UNPROCESSABLE_ENTITY,
  [UserErrorCodes.EMAIL_NOT_VERIFIED]: HttpStatus.FORBIDDEN,
  [UserErrorCodes.RATE_LIMITED]: HttpStatus.TOO_MANY_REQUESTS,
  [UserErrorCodes.STATE_CONFLICT]: HttpStatus.CONFLICT,
  [UserErrorCodes.PROFILE_INCOMPLETE]: HttpStatus.UNPROCESSABLE_ENTITY,
});

/**
 * Erro base da aplicação
 */
class AppError extends Error {
  /**
   * @param {string} message
   * @param {object} [options]
   * @param {string} [options.code]
   * @param {number} [options.status]
   * @param {any} [options.details]
   * @param {boolean} [options.expose=true] Se true, expõe mensagem ao cliente
   * @param {Error} [options.cause]
   */
  constructor(message, { code, status, details, expose = true, cause } = {}) {
    super(message);
    this.name = this.constructor.name;
    this.code = code || "APP_ERROR";
    this.status = status || HttpStatus.INTERNAL_SERVER_ERROR;
    this.details = details;
    this.expose = expose;
    if (cause) this.cause = cause; // Node 16 compat
    Error.captureStackTrace?.(this, this.constructor);
  }
  toJSON() {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      status: this.status,
      details: this.details,
    };
  }
}

/**
 * Erro específico de Usuários
 */
class UserError extends AppError {
  /** @param {string} code */
  static #defaultStatus(code) {
    return DEFAULT_STATUS[code] ?? HttpStatus.INTERNAL_SERVER_ERROR;
  }
  /**
   * Resolve mensagem com fallback por locale
   * @param {string} code
   * @param {string} [locale]
   */
  static #message(code, locale = "pt-BR") {
    const dict = MESSAGES[locale] || MESSAGES["pt-BR"];
    return dict[code] || code;
  }
  /**
   * Construtor protegido; prefira métodos estáticos
   */
  constructor(code, { message, status, details, expose = true, locale = "pt-BR", cause } = {}) {
    super(
      message || UserError.#message(code, locale),
      { code, status: status ?? UserError.#defaultStatus(code), details, expose, cause }
    );
  }

  // ===== Fábricas canônicas =====
  /** @param {any} details */
  static validation(details) {
    return new UserError(UserErrorCodes.VALIDATION_FAILED, { details });
  }
  /** @param {string} email */
  static duplicateEmail(email) {
    return new UserError(UserErrorCodes.DUPLICATE_EMAIL, { details: { email } });
  }
  /** @param {string} username */
  static duplicateUsername(username) {
    return new UserError(UserErrorCodes.DUPLICATE_USERNAME, { details: { username } });
  }
  /** @param {string|number} id */
  static notFound(id) {
    return new UserError(UserErrorCodes.NOT_FOUND, { details: { id } });
  }
  static invalidCredentials() {
    // Por segurança, não expor detalhes em auth
    return new UserError(UserErrorCodes.INVALID_CREDENTIALS, { expose: true });
  }
  static unauthorized() {
    return new UserError(UserErrorCodes.UNAUTHORIZED);
  }
  /** @param {string} action */
  static forbidden(action) {
    return new UserError(UserErrorCodes.FORBIDDEN, { details: { action } });
  }
  /** @param {{ score?: number, rules?: string[] }} details */
  static passwordWeak(details) {
    return new UserError(UserErrorCodes.PASSWORD_WEAK, { details });
  }
  static emailNotVerified() {
    return new UserError(UserErrorCodes.EMAIL_NOT_VERIFIED);
  }
  /** @param {number} [retryAfterSeconds] */
  static rateLimited(retryAfterSeconds) {
    return new UserError(UserErrorCodes.RATE_LIMITED, {
      details: { retryAfterSeconds },
    });
  }
  /** @param {string} field */
  static stateConflict(field) {
    return new UserError(UserErrorCodes.STATE_CONFLICT, { details: { field } });
  }
  static profileIncomplete(missingFields = []) {
    return new UserError(UserErrorCodes.PROFILE_INCOMPLETE, { details: { missingFields } });
  }
}

// ===== Helpers / asserts comuns =====

/** Lança NOT_FOUND se user for falsy */
function assertUserExists(user, id) {
  if (!user) throw UserError.notFound(id);
  return user;
}

/** Lança FORBIDDEN se userId !== ownerId */
function assertOwnResource(userId, ownerId) {
  if (String(userId) !== String(ownerId)) {
    throw UserError.forbidden("OPERAR_RECURSO_DE_OUTRO_USUARIO");
  }
}

/** Verifica se é um UserError */
function isUserError(err) {
  return err instanceof UserError || (err && typeof err === "object" && typeof err.code === "string" && err.code.startsWith("USR_"));
}

// ===== Middleware de tratamento para Express =====

/**
 * Cria middleware de erros padronizado.
 *
 * @param {object} [options]
 * @param {boolean} [options.includeStack=false] Incluir stack no JSON de resposta (dev)
 * @param {string} [options.locale="pt-BR"] Locale padrão p/ mensagens
 * @param {(err: Error, req: any) => number | undefined} [options.defaultStatus] Função para decidir status quando não definido
 */
function handleErrors(options = {}) {
  const { includeStack = false, locale = "pt-BR", defaultStatus } = options;

  /** @type {import('express').ErrorRequestHandler} */
  return function errorMiddleware(err, req, res, _next) {
    try {
      const expose = err?.expose !== false; // por padrão, expõe mensagens seguras
      const code = err?.code || (isUserError(err) ? err.code : "APP_ERROR");
      const status = Number(err?.status) || defaultStatus?.(err, req) || (isUserError(err) ? DEFAULT_STATUS[code] : HttpStatus.INTERNAL_SERVER_ERROR) || HttpStatus.INTERNAL_SERVER_ERROR;

      // Mensagem segura
      let message = err?.message || "Erro interno";
      if (isUserError(err) && (!err.message || err.message === code)) {
        message = MESSAGES[locale]?.[code] || MESSAGES["pt-BR"][code] || code;
      }

      const payload = {
        error: {
          code,
          message: expose ? message : "Erro",
          status,
          details: err?.details,
        },
      };
      if (includeStack) payload.error.stack = err?.stack;

      // Seta Retry-After se houver rate limit
      if (code === UserErrorCodes.RATE_LIMITED && err?.details?.retryAfterSeconds) {
        res.set("Retry-After", String(err.details.retryAfterSeconds));
      }

      res.status(status).json(payload);
    } catch (fail) {
      // fallback: nunca deixa sem resposta
      res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ error: { code: "APP_ERROR", message: "Erro inesperado", status: 500 } });
    }
  };
}

// ===== Util para extrair locale simples do header Accept-Language =====

/**
 * @param {IncomingHttpHeaders} headers
 * @param {string} [fallback="pt-BR"]
 */
function getLocale(headers, fallback = "pt-BR") {
  const h = headers?.["accept-language"]; if (!h || typeof h !== "string") return fallback;
  // formato simples: "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7"
  const first = h.split(",")[0]?.trim();
  return first || fallback;
}

// ===== Exports =====
module.exports = {
  HttpStatus,
  UserErrorCodes,
  UserError,
  handleErrors,
  assertUserExists,
  assertOwnResource,
  isUserError,
  getLocale,
};
