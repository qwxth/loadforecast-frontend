/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** Body_createPatternDraft */
export interface BodyCreatePatternDraft {
  /** Pattern Name */
  pattern_name: string;
  /** Description */
  description?: string | null;
  /** Use Case */
  use_case?: string | null;
  /** Image */
  image?: File | Blob | null;
  /** Video */
  video?: File | Blob | null;
}

/** HTTPValidationError */
export interface HTTPValidationError {
  /** Detail */
  detail?: ValidationError[];
}

/** LikeRequest */
export interface LikeRequest {
  /**
   * Value
   * @min 0
   * @max 1
   */
  value: number;
}

/** MessageResponse */
export interface MessageResponse {
  /** Message */
  message: string;
}

/** PatternAttributeChange */
export interface PatternAttributeChange {
  /**
   * Attribute Id
   * @exclusiveMin 0
   */
  attribute_id: number;
  /** Value */
  value: string | null;
}

/** PatternAttributeResponse */
export interface PatternAttributeResponse {
  /** Attribute Id */
  attribute_id: number;
  /** Name */
  name: string;
  /** Value */
  value: string | null;
}

/** PatternListResponse */
export interface PatternListResponse {
  /** Items */
  items: PatternResponse[];
  /** Total */
  total: number;
}

/** PatternPublishRequest */
export interface PatternPublishRequest {
  /** Pattern Name */
  pattern_name?: string | null;
  /**
   * Requests Per Second
   * @exclusiveMin 0
   */
  requests_per_second: number;
  /**
   * Peak Multiplier
   * @exclusiveMin 0
   */
  peak_multiplier: number;
  /**
   * Duration Hours
   * @exclusiveMin 0
   */
  duration_hours: number;
  /**
   * Description
   * @default ""
   */
  description?: string | null;
  /** Use Case */
  use_case?: string | null;
  /** Base Cpu Cores */
  base_cpu_cores?: number | null;
  /** Base Ram Gb */
  base_ram_gb?: number | null;
}

/** PatternResponse */
export interface PatternResponse {
  /** Id */
  id: number;
  /** Pattern Name */
  pattern_name: string;
  /** Pattern Code */
  pattern_code: string;
  /** Status */
  status: string;
  /** Expected Request Count */
  expected_request_count: number | null;
  /** Average Request Count */
  average_request_count: number | null;
  /** Requests Per Second */
  requests_per_second: number | null;
  /** Peak Multiplier */
  peak_multiplier: number | null;
  /** Duration Hours */
  duration_hours: number | null;
  /** Description */
  description: string | null;
  /** Use Case */
  use_case: string | null;
  /** Image Url */
  image_url: string | null;
  /** Video Url */
  video_url: string | null;
  /** Base Cpu Cores */
  base_cpu_cores: number | null;
  /** Base Ram Gb */
  base_ram_gb: number | null;
  /**
   * Created At
   * @format date-time
   */
  created_at: string;
  /** Published At */
  published_at?: string | null;
  /** Creator Id */
  creator_id: number;
  /**
   * Likes Count
   * @default 0
   */
  likes_count?: number;
  /**
   * Is Owner
   * @default 0
   */
  is_owner?: number;
  /**
   * Is Liked
   * @default 0
   */
  is_liked?: number;
}

/** UserLoginRequest */
export interface UserLoginRequest {
  /** Username */
  username: string;
  /** Password */
  password: string;
}

/** UserRegisterRequest */
export interface UserRegisterRequest {
  /**
   * Username
   * @minLength 3
   * @maxLength 50
   */
  username: string;
  /**
   * Email
   * @format email
   */
  email: string;
  /**
   * Password
   * @minLength 6
   */
  password: string;
}

/** UserResponse */
export interface UserResponse {
  /** Id */
  id: number;
  /** Username */
  username: string;
  /** Email */
  email: string;
  /**
   * Created At
   * @format date-time
   */
  created_at: string;
}

/** ValidationError */
export interface ValidationError {
  /** Location */
  loc: (string | number)[];
  /** Message */
  msg: string;
  /** Error Type */
  type: string;
  /** Input */
  input?: any;
  /** Context */
  ctx?: object;
}

export interface ListPatternsParams {
  /**
   * Max Expected
   * Макс. матожидание (млн)
   */
  max_expected?: number | null;
  /**
   * Min Rps
   * Мин. RPS
   */
  min_rps?: number | null;
  /**
   * Max Rps
   * Макс. RPS
   */
  max_rps?: number | null;
  /**
   * Search
   * Поиск по названию
   */
  search?: string | null;
}

export interface ReadPatternFeedParams {
  /**
   * Current Id
   * ID последней показанной записи
   */
  current_id?: number | null;
  /**
   * Another
   * 1 - показать другую запись
   * @min 0
   * @max 1
   * @default 0
   */
  another?: number;
}

export interface GetPatternParams {
  /**
   * Next
   * Если true - вернуть следующий паттерн
   * @default false
   */
  next?: boolean;
  /** Pattern Id */
  patternId: number;
}

export interface DeletePatternParams {
  /** Pattern Id */
  patternId: number;
}

export interface GetPatternAttributesParams {
  /** Pattern Id */
  patternId: number;
}

export interface UpdatePatternAttributesParams {
  /** Pattern Id */
  patternId: number;
}

export interface PublishPatternParams {
  /** Pattern Id */
  patternId: number;
}

export interface LikePatternParams {
  /** Pattern Id */
  patternId: number;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title LoadForecast API
 * @version 1.0.0
 *
 * REST API для управления паттернами нагрузки.
 *
 * Авторизация построена на сессиях: POST /api/users/login создаёт сессию в Redis и возвращает HttpOnly cookie session_id. Выполните вход в Swagger UI, чтобы браузер передавал cookie автоматически. В Postman можно передать cookie в заголовке Cookie.
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * @description Доступно без авторизации. Если пользователь авторизован - в ответе проставляется is_owner.
     *
     * @tags load_patterns
     * @name ListPatterns
     * @summary Список опубликованных паттернов
     * @request GET:/api/load_patterns
     * @secure
     */
    listPatterns: (
      query: ListPatternsParams = {},
      params: RequestParams = {},
    ) =>
      this.request<PatternListResponse, HTTPValidationError>({
        path: `/api/load_patterns`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Требуется авторизация. creator_id проставляется автоматически из сессии, с клиента не принимается.
     *
     * @tags load_patterns
     * @name CreatePatternDraft
     * @summary Создать черновик паттерна
     * @request POST:/api/load_patterns
     * @secure
     */
    createPatternDraft: (
      data: BodyCreatePatternDraft,
      params: RequestParams = {},
    ) =>
      this.request<PatternResponse, HTTPValidationError>({
        path: `/api/load_patterns`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Доступно без авторизации. another=1 возвращает следующую запись после current_id.
     *
     * @tags load_patterns
     * @name ReadPatternFeed
     * @summary Лента (всегда одна запись)
     * @request GET:/api/load_patterns/feed
     * @secure
     */
    readPatternFeed: (
      query: ReadPatternFeedParams = {},
      params: RequestParams = {},
    ) =>
      this.request<PatternResponse, HTTPValidationError>({
        path: `/api/load_patterns/feed`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Требуется авторизация - черновик привязан к конкретному пользователю.
     *
     * @tags load_patterns
     * @name GetPatternDraft
     * @summary Получить свой черновик
     * @request GET:/api/load_patterns/draft
     * @secure
     */
    getPatternDraft: (params: RequestParams = {}) =>
      this.request<PatternResponse, any>({
        path: `/api/load_patterns/draft`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Доступно без авторизации для опубликованных записей. Чужой черновик недоступен.
     *
     * @tags load_patterns
     * @name GetPattern
     * @summary Получить паттерн по ID (или следующий через next=true)
     * @request GET:/api/load_patterns/{pattern_id}
     * @secure
     */
    getPattern: (
      { patternId, ...query }: GetPatternParams,
      params: RequestParams = {},
    ) =>
      this.request<PatternResponse, HTTPValidationError>({
        path: `/api/load_patterns/${patternId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Требуется авторизация. Удалять можно только свои паттерны.
     *
     * @tags load_patterns
     * @name DeletePattern
     * @summary Удалить паттерн (soft delete)
     * @request DELETE:/api/load_patterns/{pattern_id}
     * @secure
     */
    deletePattern: (
      { patternId }: DeletePatternParams,
      params: RequestParams = {},
    ) =>
      this.request<MessageResponse, HTTPValidationError>({
        path: `/api/load_patterns/${patternId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Каждое определение атрибута возвращается для любого доступного паттерна. У незаполненного атрибута value равно null.
     *
     * @tags load_patterns
     * @name GetPatternAttributes
     * @summary Дополнительные атрибуты паттерна
     * @request GET:/api/load_patterns/{pattern_id}/attributes
     * @secure
     */
    getPatternAttributes: (
      { patternId }: GetPatternAttributesParams,
      params: RequestParams = {},
    ) =>
      this.request<PatternAttributeResponse[], HTTPValidationError>({
        path: `/api/load_patterns/${patternId}/attributes`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Передайте изменённые значения. null или пустая строка очищает значение, сохраняя определение атрибута.
     *
     * @tags load_patterns
     * @name UpdatePatternAttributes
     * @summary Изменить значения атрибутов своего паттерна
     * @request PATCH:/api/load_patterns/{pattern_id}/attributes
     * @secure
     */
    updatePatternAttributes: (
      { patternId }: UpdatePatternAttributesParams,
      data: PatternAttributeChange[],
      params: RequestParams = {},
    ) =>
      this.request<PatternAttributeResponse[], HTTPValidationError>({
        path: `/api/load_patterns/${patternId}/attributes`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Требуется авторизация. Без сессии - 401. Если паттерн чужой - 403.
     *
     * @tags load_patterns
     * @name PublishPattern
     * @summary Опубликовать черновик (draft -> published)
     * @request PUT:/api/load_patterns/{pattern_id}/publish
     * @secure
     */
    publishPattern: (
      { patternId }: PublishPatternParams,
      data: PatternPublishRequest,
      params: RequestParams = {},
    ) =>
      this.request<PatternResponse, HTTPValidationError>({
        path: `/api/load_patterns/${patternId}/publish`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Требуется авторизация. value=1 ставит лайк, value=0 убирает.
     *
     * @tags load_patterns
     * @name LikePattern
     * @summary Поставить/убрать лайк
     * @request POST:/api/load_patterns/{pattern_id}/like
     * @secure
     */
    likePattern: (
      { patternId }: LikePatternParams,
      data: LikeRequest,
      params: RequestParams = {},
    ) =>
      this.request<MessageResponse, HTTPValidationError>({
        path: `/api/load_patterns/${patternId}/like`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Создаёт пользователя. Пароль хранится как SHA-256 хэш и никогда не возвращается клиенту.
     *
     * @tags users
     * @name RegisterUser
     * @summary Регистрация нового пользователя
     * @request POST:/api/users/register
     */
    registerUser: (data: UserRegisterRequest, params: RequestParams = {}) =>
      this.request<UserResponse, HTTPValidationError>({
        path: `/api/users/register`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Проверяет логин и пароль, создаёт сессию в Redis (TTL 24 часа) и устанавливает httponly cookie session_id. Эта cookie даёт доступ к методам создателя: создание, публикация, удаление, лайк.
     *
     * @tags users
     * @name LoginUser
     * @summary Аутентификация (вход)
     * @request POST:/api/users/login
     */
    loginUser: (data: UserLoginRequest, params: RequestParams = {}) =>
      this.request<MessageResponse, HTTPValidationError>({
        path: `/api/users/login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Удаляет сессию из Redis и очищает cookie session_id.
     *
     * @tags users
     * @name LogoutUser
     * @summary Деавторизация (выход)
     * @request POST:/api/users/logout
     */
    logoutUser: (params: RequestParams = {}) =>
      this.request<MessageResponse, any>({
        path: `/api/users/logout`,
        method: "POST",
        format: "json",
        ...params,
      }),
  };
}
