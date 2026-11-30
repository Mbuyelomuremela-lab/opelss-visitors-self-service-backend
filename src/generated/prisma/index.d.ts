
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model visitors
 * 
 */
export type visitors = $Result.DefaultSelection<Prisma.$visitorsPayload>
/**
 * Model activity_logs
 * 
 */
export type activity_logs = $Result.DefaultSelection<Prisma.$activity_logsPayload>
/**
 * Model alembic_version
 * 
 */
export type alembic_version = $Result.DefaultSelection<Prisma.$alembic_versionPayload>
/**
 * Model announcements
 * 
 */
export type announcements = $Result.DefaultSelection<Prisma.$announcementsPayload>
/**
 * Model assets
 * 
 */
export type assets = $Result.DefaultSelection<Prisma.$assetsPayload>
/**
 * Model attendance_audits
 * 
 */
export type attendance_audits = $Result.DefaultSelection<Prisma.$attendance_auditsPayload>
/**
 * Model attendance_logs
 * 
 */
export type attendance_logs = $Result.DefaultSelection<Prisma.$attendance_logsPayload>
/**
 * Model enquiries
 * 
 */
export type enquiries = $Result.DefaultSelection<Prisma.$enquiriesPayload>
/**
 * Model labs
 * 
 */
export type labs = $Result.DefaultSelection<Prisma.$labsPayload>
/**
 * Model programme_facilitators
 * 
 */
export type programme_facilitators = $Result.DefaultSelection<Prisma.$programme_facilitatorsPayload>
/**
 * Model programmes
 * 
 */
export type programmes = $Result.DefaultSelection<Prisma.$programmesPayload>
/**
 * Model provinces
 * 
 */
export type provinces = $Result.DefaultSelection<Prisma.$provincesPayload>
/**
 * Model users
 * 
 */
export type users = $Result.DefaultSelection<Prisma.$usersPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Visitors
 * const visitors = await prisma.visitors.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Visitors
   * const visitors = await prisma.visitors.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.visitors`: Exposes CRUD operations for the **visitors** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Visitors
    * const visitors = await prisma.visitors.findMany()
    * ```
    */
  get visitors(): Prisma.visitorsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.activity_logs`: Exposes CRUD operations for the **activity_logs** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Activity_logs
    * const activity_logs = await prisma.activity_logs.findMany()
    * ```
    */
  get activity_logs(): Prisma.activity_logsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.alembic_version`: Exposes CRUD operations for the **alembic_version** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Alembic_versions
    * const alembic_versions = await prisma.alembic_version.findMany()
    * ```
    */
  get alembic_version(): Prisma.alembic_versionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.announcements`: Exposes CRUD operations for the **announcements** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Announcements
    * const announcements = await prisma.announcements.findMany()
    * ```
    */
  get announcements(): Prisma.announcementsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.assets`: Exposes CRUD operations for the **assets** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Assets
    * const assets = await prisma.assets.findMany()
    * ```
    */
  get assets(): Prisma.assetsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.attendance_audits`: Exposes CRUD operations for the **attendance_audits** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Attendance_audits
    * const attendance_audits = await prisma.attendance_audits.findMany()
    * ```
    */
  get attendance_audits(): Prisma.attendance_auditsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.attendance_logs`: Exposes CRUD operations for the **attendance_logs** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Attendance_logs
    * const attendance_logs = await prisma.attendance_logs.findMany()
    * ```
    */
  get attendance_logs(): Prisma.attendance_logsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.enquiries`: Exposes CRUD operations for the **enquiries** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Enquiries
    * const enquiries = await prisma.enquiries.findMany()
    * ```
    */
  get enquiries(): Prisma.enquiriesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.labs`: Exposes CRUD operations for the **labs** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Labs
    * const labs = await prisma.labs.findMany()
    * ```
    */
  get labs(): Prisma.labsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.programme_facilitators`: Exposes CRUD operations for the **programme_facilitators** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Programme_facilitators
    * const programme_facilitators = await prisma.programme_facilitators.findMany()
    * ```
    */
  get programme_facilitators(): Prisma.programme_facilitatorsDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.programmes`: Exposes CRUD operations for the **programmes** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Programmes
    * const programmes = await prisma.programmes.findMany()
    * ```
    */
  get programmes(): Prisma.programmesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.provinces`: Exposes CRUD operations for the **provinces** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Provinces
    * const provinces = await prisma.provinces.findMany()
    * ```
    */
  get provinces(): Prisma.provincesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.users`: Exposes CRUD operations for the **users** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.users.findMany()
    * ```
    */
  get users(): Prisma.usersDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.10.0
   * Query Engine version: 0edf323efd1d98336f3f0a68684b56f689b900d3
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    visitors: 'visitors',
    activity_logs: 'activity_logs',
    alembic_version: 'alembic_version',
    announcements: 'announcements',
    assets: 'assets',
    attendance_audits: 'attendance_audits',
    attendance_logs: 'attendance_logs',
    enquiries: 'enquiries',
    labs: 'labs',
    programme_facilitators: 'programme_facilitators',
    programmes: 'programmes',
    provinces: 'provinces',
    users: 'users'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "visitors" | "activity_logs" | "alembic_version" | "announcements" | "assets" | "attendance_audits" | "attendance_logs" | "enquiries" | "labs" | "programme_facilitators" | "programmes" | "provinces" | "users"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      visitors: {
        payload: Prisma.$visitorsPayload<ExtArgs>
        fields: Prisma.visitorsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.visitorsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.visitorsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload>
          }
          findFirst: {
            args: Prisma.visitorsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.visitorsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload>
          }
          findMany: {
            args: Prisma.visitorsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload>[]
          }
          create: {
            args: Prisma.visitorsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload>
          }
          createMany: {
            args: Prisma.visitorsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.visitorsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload>[]
          }
          delete: {
            args: Prisma.visitorsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload>
          }
          update: {
            args: Prisma.visitorsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload>
          }
          deleteMany: {
            args: Prisma.visitorsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.visitorsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.visitorsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload>[]
          }
          upsert: {
            args: Prisma.visitorsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$visitorsPayload>
          }
          aggregate: {
            args: Prisma.VisitorsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVisitors>
          }
          groupBy: {
            args: Prisma.visitorsGroupByArgs<ExtArgs>
            result: $Utils.Optional<VisitorsGroupByOutputType>[]
          }
          count: {
            args: Prisma.visitorsCountArgs<ExtArgs>
            result: $Utils.Optional<VisitorsCountAggregateOutputType> | number
          }
        }
      }
      activity_logs: {
        payload: Prisma.$activity_logsPayload<ExtArgs>
        fields: Prisma.activity_logsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.activity_logsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.activity_logsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          findFirst: {
            args: Prisma.activity_logsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.activity_logsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          findMany: {
            args: Prisma.activity_logsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>[]
          }
          create: {
            args: Prisma.activity_logsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          createMany: {
            args: Prisma.activity_logsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.activity_logsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>[]
          }
          delete: {
            args: Prisma.activity_logsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          update: {
            args: Prisma.activity_logsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          deleteMany: {
            args: Prisma.activity_logsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.activity_logsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.activity_logsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>[]
          }
          upsert: {
            args: Prisma.activity_logsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$activity_logsPayload>
          }
          aggregate: {
            args: Prisma.Activity_logsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateActivity_logs>
          }
          groupBy: {
            args: Prisma.activity_logsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Activity_logsGroupByOutputType>[]
          }
          count: {
            args: Prisma.activity_logsCountArgs<ExtArgs>
            result: $Utils.Optional<Activity_logsCountAggregateOutputType> | number
          }
        }
      }
      alembic_version: {
        payload: Prisma.$alembic_versionPayload<ExtArgs>
        fields: Prisma.alembic_versionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.alembic_versionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.alembic_versionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload>
          }
          findFirst: {
            args: Prisma.alembic_versionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.alembic_versionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload>
          }
          findMany: {
            args: Prisma.alembic_versionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload>[]
          }
          create: {
            args: Prisma.alembic_versionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload>
          }
          createMany: {
            args: Prisma.alembic_versionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.alembic_versionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload>[]
          }
          delete: {
            args: Prisma.alembic_versionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload>
          }
          update: {
            args: Prisma.alembic_versionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload>
          }
          deleteMany: {
            args: Prisma.alembic_versionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.alembic_versionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.alembic_versionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload>[]
          }
          upsert: {
            args: Prisma.alembic_versionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$alembic_versionPayload>
          }
          aggregate: {
            args: Prisma.Alembic_versionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAlembic_version>
          }
          groupBy: {
            args: Prisma.alembic_versionGroupByArgs<ExtArgs>
            result: $Utils.Optional<Alembic_versionGroupByOutputType>[]
          }
          count: {
            args: Prisma.alembic_versionCountArgs<ExtArgs>
            result: $Utils.Optional<Alembic_versionCountAggregateOutputType> | number
          }
        }
      }
      announcements: {
        payload: Prisma.$announcementsPayload<ExtArgs>
        fields: Prisma.announcementsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.announcementsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.announcementsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload>
          }
          findFirst: {
            args: Prisma.announcementsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.announcementsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload>
          }
          findMany: {
            args: Prisma.announcementsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload>[]
          }
          create: {
            args: Prisma.announcementsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload>
          }
          createMany: {
            args: Prisma.announcementsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.announcementsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload>[]
          }
          delete: {
            args: Prisma.announcementsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload>
          }
          update: {
            args: Prisma.announcementsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload>
          }
          deleteMany: {
            args: Prisma.announcementsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.announcementsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.announcementsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload>[]
          }
          upsert: {
            args: Prisma.announcementsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$announcementsPayload>
          }
          aggregate: {
            args: Prisma.AnnouncementsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnnouncements>
          }
          groupBy: {
            args: Prisma.announcementsGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnnouncementsGroupByOutputType>[]
          }
          count: {
            args: Prisma.announcementsCountArgs<ExtArgs>
            result: $Utils.Optional<AnnouncementsCountAggregateOutputType> | number
          }
        }
      }
      assets: {
        payload: Prisma.$assetsPayload<ExtArgs>
        fields: Prisma.assetsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.assetsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.assetsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload>
          }
          findFirst: {
            args: Prisma.assetsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.assetsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload>
          }
          findMany: {
            args: Prisma.assetsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload>[]
          }
          create: {
            args: Prisma.assetsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload>
          }
          createMany: {
            args: Prisma.assetsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.assetsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload>[]
          }
          delete: {
            args: Prisma.assetsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload>
          }
          update: {
            args: Prisma.assetsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload>
          }
          deleteMany: {
            args: Prisma.assetsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.assetsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.assetsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload>[]
          }
          upsert: {
            args: Prisma.assetsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$assetsPayload>
          }
          aggregate: {
            args: Prisma.AssetsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAssets>
          }
          groupBy: {
            args: Prisma.assetsGroupByArgs<ExtArgs>
            result: $Utils.Optional<AssetsGroupByOutputType>[]
          }
          count: {
            args: Prisma.assetsCountArgs<ExtArgs>
            result: $Utils.Optional<AssetsCountAggregateOutputType> | number
          }
        }
      }
      attendance_audits: {
        payload: Prisma.$attendance_auditsPayload<ExtArgs>
        fields: Prisma.attendance_auditsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.attendance_auditsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.attendance_auditsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload>
          }
          findFirst: {
            args: Prisma.attendance_auditsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.attendance_auditsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload>
          }
          findMany: {
            args: Prisma.attendance_auditsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload>[]
          }
          create: {
            args: Prisma.attendance_auditsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload>
          }
          createMany: {
            args: Prisma.attendance_auditsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.attendance_auditsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload>[]
          }
          delete: {
            args: Prisma.attendance_auditsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload>
          }
          update: {
            args: Prisma.attendance_auditsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload>
          }
          deleteMany: {
            args: Prisma.attendance_auditsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.attendance_auditsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.attendance_auditsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload>[]
          }
          upsert: {
            args: Prisma.attendance_auditsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_auditsPayload>
          }
          aggregate: {
            args: Prisma.Attendance_auditsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAttendance_audits>
          }
          groupBy: {
            args: Prisma.attendance_auditsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Attendance_auditsGroupByOutputType>[]
          }
          count: {
            args: Prisma.attendance_auditsCountArgs<ExtArgs>
            result: $Utils.Optional<Attendance_auditsCountAggregateOutputType> | number
          }
        }
      }
      attendance_logs: {
        payload: Prisma.$attendance_logsPayload<ExtArgs>
        fields: Prisma.attendance_logsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.attendance_logsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.attendance_logsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload>
          }
          findFirst: {
            args: Prisma.attendance_logsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.attendance_logsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload>
          }
          findMany: {
            args: Prisma.attendance_logsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload>[]
          }
          create: {
            args: Prisma.attendance_logsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload>
          }
          createMany: {
            args: Prisma.attendance_logsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.attendance_logsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload>[]
          }
          delete: {
            args: Prisma.attendance_logsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload>
          }
          update: {
            args: Prisma.attendance_logsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload>
          }
          deleteMany: {
            args: Prisma.attendance_logsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.attendance_logsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.attendance_logsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload>[]
          }
          upsert: {
            args: Prisma.attendance_logsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$attendance_logsPayload>
          }
          aggregate: {
            args: Prisma.Attendance_logsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAttendance_logs>
          }
          groupBy: {
            args: Prisma.attendance_logsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Attendance_logsGroupByOutputType>[]
          }
          count: {
            args: Prisma.attendance_logsCountArgs<ExtArgs>
            result: $Utils.Optional<Attendance_logsCountAggregateOutputType> | number
          }
        }
      }
      enquiries: {
        payload: Prisma.$enquiriesPayload<ExtArgs>
        fields: Prisma.enquiriesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.enquiriesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.enquiriesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload>
          }
          findFirst: {
            args: Prisma.enquiriesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.enquiriesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload>
          }
          findMany: {
            args: Prisma.enquiriesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload>[]
          }
          create: {
            args: Prisma.enquiriesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload>
          }
          createMany: {
            args: Prisma.enquiriesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.enquiriesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload>[]
          }
          delete: {
            args: Prisma.enquiriesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload>
          }
          update: {
            args: Prisma.enquiriesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload>
          }
          deleteMany: {
            args: Prisma.enquiriesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.enquiriesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.enquiriesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload>[]
          }
          upsert: {
            args: Prisma.enquiriesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$enquiriesPayload>
          }
          aggregate: {
            args: Prisma.EnquiriesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEnquiries>
          }
          groupBy: {
            args: Prisma.enquiriesGroupByArgs<ExtArgs>
            result: $Utils.Optional<EnquiriesGroupByOutputType>[]
          }
          count: {
            args: Prisma.enquiriesCountArgs<ExtArgs>
            result: $Utils.Optional<EnquiriesCountAggregateOutputType> | number
          }
        }
      }
      labs: {
        payload: Prisma.$labsPayload<ExtArgs>
        fields: Prisma.labsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.labsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.labsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload>
          }
          findFirst: {
            args: Prisma.labsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.labsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload>
          }
          findMany: {
            args: Prisma.labsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload>[]
          }
          create: {
            args: Prisma.labsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload>
          }
          createMany: {
            args: Prisma.labsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.labsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload>[]
          }
          delete: {
            args: Prisma.labsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload>
          }
          update: {
            args: Prisma.labsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload>
          }
          deleteMany: {
            args: Prisma.labsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.labsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.labsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload>[]
          }
          upsert: {
            args: Prisma.labsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$labsPayload>
          }
          aggregate: {
            args: Prisma.LabsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLabs>
          }
          groupBy: {
            args: Prisma.labsGroupByArgs<ExtArgs>
            result: $Utils.Optional<LabsGroupByOutputType>[]
          }
          count: {
            args: Prisma.labsCountArgs<ExtArgs>
            result: $Utils.Optional<LabsCountAggregateOutputType> | number
          }
        }
      }
      programme_facilitators: {
        payload: Prisma.$programme_facilitatorsPayload<ExtArgs>
        fields: Prisma.programme_facilitatorsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.programme_facilitatorsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.programme_facilitatorsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload>
          }
          findFirst: {
            args: Prisma.programme_facilitatorsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.programme_facilitatorsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload>
          }
          findMany: {
            args: Prisma.programme_facilitatorsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload>[]
          }
          create: {
            args: Prisma.programme_facilitatorsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload>
          }
          createMany: {
            args: Prisma.programme_facilitatorsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.programme_facilitatorsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload>[]
          }
          delete: {
            args: Prisma.programme_facilitatorsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload>
          }
          update: {
            args: Prisma.programme_facilitatorsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload>
          }
          deleteMany: {
            args: Prisma.programme_facilitatorsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.programme_facilitatorsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.programme_facilitatorsUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload>[]
          }
          upsert: {
            args: Prisma.programme_facilitatorsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programme_facilitatorsPayload>
          }
          aggregate: {
            args: Prisma.Programme_facilitatorsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProgramme_facilitators>
          }
          groupBy: {
            args: Prisma.programme_facilitatorsGroupByArgs<ExtArgs>
            result: $Utils.Optional<Programme_facilitatorsGroupByOutputType>[]
          }
          count: {
            args: Prisma.programme_facilitatorsCountArgs<ExtArgs>
            result: $Utils.Optional<Programme_facilitatorsCountAggregateOutputType> | number
          }
        }
      }
      programmes: {
        payload: Prisma.$programmesPayload<ExtArgs>
        fields: Prisma.programmesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.programmesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.programmesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload>
          }
          findFirst: {
            args: Prisma.programmesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.programmesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload>
          }
          findMany: {
            args: Prisma.programmesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload>[]
          }
          create: {
            args: Prisma.programmesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload>
          }
          createMany: {
            args: Prisma.programmesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.programmesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload>[]
          }
          delete: {
            args: Prisma.programmesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload>
          }
          update: {
            args: Prisma.programmesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload>
          }
          deleteMany: {
            args: Prisma.programmesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.programmesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.programmesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload>[]
          }
          upsert: {
            args: Prisma.programmesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$programmesPayload>
          }
          aggregate: {
            args: Prisma.ProgrammesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProgrammes>
          }
          groupBy: {
            args: Prisma.programmesGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProgrammesGroupByOutputType>[]
          }
          count: {
            args: Prisma.programmesCountArgs<ExtArgs>
            result: $Utils.Optional<ProgrammesCountAggregateOutputType> | number
          }
        }
      }
      provinces: {
        payload: Prisma.$provincesPayload<ExtArgs>
        fields: Prisma.provincesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.provincesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.provincesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload>
          }
          findFirst: {
            args: Prisma.provincesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.provincesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload>
          }
          findMany: {
            args: Prisma.provincesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload>[]
          }
          create: {
            args: Prisma.provincesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload>
          }
          createMany: {
            args: Prisma.provincesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.provincesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload>[]
          }
          delete: {
            args: Prisma.provincesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload>
          }
          update: {
            args: Prisma.provincesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload>
          }
          deleteMany: {
            args: Prisma.provincesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.provincesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.provincesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload>[]
          }
          upsert: {
            args: Prisma.provincesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$provincesPayload>
          }
          aggregate: {
            args: Prisma.ProvincesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateProvinces>
          }
          groupBy: {
            args: Prisma.provincesGroupByArgs<ExtArgs>
            result: $Utils.Optional<ProvincesGroupByOutputType>[]
          }
          count: {
            args: Prisma.provincesCountArgs<ExtArgs>
            result: $Utils.Optional<ProvincesCountAggregateOutputType> | number
          }
        }
      }
      users: {
        payload: Prisma.$usersPayload<ExtArgs>
        fields: Prisma.usersFieldRefs
        operations: {
          findUnique: {
            args: Prisma.usersFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.usersFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          findFirst: {
            args: Prisma.usersFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.usersFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          findMany: {
            args: Prisma.usersFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>[]
          }
          create: {
            args: Prisma.usersCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          createMany: {
            args: Prisma.usersCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.usersCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>[]
          }
          delete: {
            args: Prisma.usersDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          update: {
            args: Prisma.usersUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          deleteMany: {
            args: Prisma.usersDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.usersUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.usersUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>[]
          }
          upsert: {
            args: Prisma.usersUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$usersPayload>
          }
          aggregate: {
            args: Prisma.UsersAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUsers>
          }
          groupBy: {
            args: Prisma.usersGroupByArgs<ExtArgs>
            result: $Utils.Optional<UsersGroupByOutputType>[]
          }
          count: {
            args: Prisma.usersCountArgs<ExtArgs>
            result: $Utils.Optional<UsersCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    visitors?: visitorsOmit
    activity_logs?: activity_logsOmit
    alembic_version?: alembic_versionOmit
    announcements?: announcementsOmit
    assets?: assetsOmit
    attendance_audits?: attendance_auditsOmit
    attendance_logs?: attendance_logsOmit
    enquiries?: enquiriesOmit
    labs?: labsOmit
    programme_facilitators?: programme_facilitatorsOmit
    programmes?: programmesOmit
    provinces?: provincesOmit
    users?: usersOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type Attendance_logsCountOutputType
   */

  export type Attendance_logsCountOutputType = {
    attendance_audits: number
  }

  export type Attendance_logsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    attendance_audits?: boolean | Attendance_logsCountOutputTypeCountAttendance_auditsArgs
  }

  // Custom InputTypes
  /**
   * Attendance_logsCountOutputType without action
   */
  export type Attendance_logsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance_logsCountOutputType
     */
    select?: Attendance_logsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Attendance_logsCountOutputType without action
   */
  export type Attendance_logsCountOutputTypeCountAttendance_auditsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: attendance_auditsWhereInput
  }


  /**
   * Count Type LabsCountOutputType
   */

  export type LabsCountOutputType = {
    assets: number
    attendance_logs: number
    enquiries: number
    programmes: number
    users: number
    visitors: number
  }

  export type LabsCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assets?: boolean | LabsCountOutputTypeCountAssetsArgs
    attendance_logs?: boolean | LabsCountOutputTypeCountAttendance_logsArgs
    enquiries?: boolean | LabsCountOutputTypeCountEnquiriesArgs
    programmes?: boolean | LabsCountOutputTypeCountProgrammesArgs
    users?: boolean | LabsCountOutputTypeCountUsersArgs
    visitors?: boolean | LabsCountOutputTypeCountVisitorsArgs
  }

  // Custom InputTypes
  /**
   * LabsCountOutputType without action
   */
  export type LabsCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LabsCountOutputType
     */
    select?: LabsCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * LabsCountOutputType without action
   */
  export type LabsCountOutputTypeCountAssetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: assetsWhereInput
  }

  /**
   * LabsCountOutputType without action
   */
  export type LabsCountOutputTypeCountAttendance_logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: attendance_logsWhereInput
  }

  /**
   * LabsCountOutputType without action
   */
  export type LabsCountOutputTypeCountEnquiriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: enquiriesWhereInput
  }

  /**
   * LabsCountOutputType without action
   */
  export type LabsCountOutputTypeCountProgrammesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: programmesWhereInput
  }

  /**
   * LabsCountOutputType without action
   */
  export type LabsCountOutputTypeCountUsersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: usersWhereInput
  }

  /**
   * LabsCountOutputType without action
   */
  export type LabsCountOutputTypeCountVisitorsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: visitorsWhereInput
  }


  /**
   * Count Type ProgrammesCountOutputType
   */

  export type ProgrammesCountOutputType = {
    programme_facilitators: number
  }

  export type ProgrammesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programme_facilitators?: boolean | ProgrammesCountOutputTypeCountProgramme_facilitatorsArgs
  }

  // Custom InputTypes
  /**
   * ProgrammesCountOutputType without action
   */
  export type ProgrammesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProgrammesCountOutputType
     */
    select?: ProgrammesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProgrammesCountOutputType without action
   */
  export type ProgrammesCountOutputTypeCountProgramme_facilitatorsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: programme_facilitatorsWhereInput
  }


  /**
   * Count Type ProvincesCountOutputType
   */

  export type ProvincesCountOutputType = {
    labs: number
  }

  export type ProvincesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    labs?: boolean | ProvincesCountOutputTypeCountLabsArgs
  }

  // Custom InputTypes
  /**
   * ProvincesCountOutputType without action
   */
  export type ProvincesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProvincesCountOutputType
     */
    select?: ProvincesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ProvincesCountOutputType without action
   */
  export type ProvincesCountOutputTypeCountLabsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: labsWhereInput
  }


  /**
   * Count Type UsersCountOutputType
   */

  export type UsersCountOutputType = {
    activity_logs: number
    announcements: number
    assets: number
    attendance_audits: number
    attendance_logs: number
    enquiries: number
    programme_facilitators: number
    programmes: number
  }

  export type UsersCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    activity_logs?: boolean | UsersCountOutputTypeCountActivity_logsArgs
    announcements?: boolean | UsersCountOutputTypeCountAnnouncementsArgs
    assets?: boolean | UsersCountOutputTypeCountAssetsArgs
    attendance_audits?: boolean | UsersCountOutputTypeCountAttendance_auditsArgs
    attendance_logs?: boolean | UsersCountOutputTypeCountAttendance_logsArgs
    enquiries?: boolean | UsersCountOutputTypeCountEnquiriesArgs
    programme_facilitators?: boolean | UsersCountOutputTypeCountProgramme_facilitatorsArgs
    programmes?: boolean | UsersCountOutputTypeCountProgrammesArgs
  }

  // Custom InputTypes
  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UsersCountOutputType
     */
    select?: UsersCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountActivity_logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: activity_logsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountAnnouncementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: announcementsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountAssetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: assetsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountAttendance_auditsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: attendance_auditsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountAttendance_logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: attendance_logsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountEnquiriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: enquiriesWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountProgramme_facilitatorsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: programme_facilitatorsWhereInput
  }

  /**
   * UsersCountOutputType without action
   */
  export type UsersCountOutputTypeCountProgrammesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: programmesWhereInput
  }


  /**
   * Models
   */

  /**
   * Model visitors
   */

  export type AggregateVisitors = {
    _count: VisitorsCountAggregateOutputType | null
    _avg: VisitorsAvgAggregateOutputType | null
    _sum: VisitorsSumAggregateOutputType | null
    _min: VisitorsMinAggregateOutputType | null
    _max: VisitorsMaxAggregateOutputType | null
  }

  export type VisitorsAvgAggregateOutputType = {
    id: number | null
    lab_id: number | null
  }

  export type VisitorsSumAggregateOutputType = {
    id: number | null
    lab_id: number | null
  }

  export type VisitorsMinAggregateOutputType = {
    id: number | null
    visitor_name: string | null
    category: string | null
    purpose: string | null
    visit_date: Date | null
    lab_id: number | null
    student_number: string | null
    cellphone_number: string | null
    sace_number: string | null
    id_number_encrypted: string | null
  }

  export type VisitorsMaxAggregateOutputType = {
    id: number | null
    visitor_name: string | null
    category: string | null
    purpose: string | null
    visit_date: Date | null
    lab_id: number | null
    student_number: string | null
    cellphone_number: string | null
    sace_number: string | null
    id_number_encrypted: string | null
  }

  export type VisitorsCountAggregateOutputType = {
    id: number
    visitor_name: number
    category: number
    purpose: number
    visit_date: number
    lab_id: number
    student_number: number
    cellphone_number: number
    sace_number: number
    id_number_encrypted: number
    _all: number
  }


  export type VisitorsAvgAggregateInputType = {
    id?: true
    lab_id?: true
  }

  export type VisitorsSumAggregateInputType = {
    id?: true
    lab_id?: true
  }

  export type VisitorsMinAggregateInputType = {
    id?: true
    visitor_name?: true
    category?: true
    purpose?: true
    visit_date?: true
    lab_id?: true
    student_number?: true
    cellphone_number?: true
    sace_number?: true
    id_number_encrypted?: true
  }

  export type VisitorsMaxAggregateInputType = {
    id?: true
    visitor_name?: true
    category?: true
    purpose?: true
    visit_date?: true
    lab_id?: true
    student_number?: true
    cellphone_number?: true
    sace_number?: true
    id_number_encrypted?: true
  }

  export type VisitorsCountAggregateInputType = {
    id?: true
    visitor_name?: true
    category?: true
    purpose?: true
    visit_date?: true
    lab_id?: true
    student_number?: true
    cellphone_number?: true
    sace_number?: true
    id_number_encrypted?: true
    _all?: true
  }

  export type VisitorsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which visitors to aggregate.
     */
    where?: visitorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of visitors to fetch.
     */
    orderBy?: visitorsOrderByWithRelationInput | visitorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: visitorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` visitors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` visitors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned visitors
    **/
    _count?: true | VisitorsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VisitorsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VisitorsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VisitorsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VisitorsMaxAggregateInputType
  }

  export type GetVisitorsAggregateType<T extends VisitorsAggregateArgs> = {
        [P in keyof T & keyof AggregateVisitors]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVisitors[P]>
      : GetScalarType<T[P], AggregateVisitors[P]>
  }




  export type visitorsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: visitorsWhereInput
    orderBy?: visitorsOrderByWithAggregationInput | visitorsOrderByWithAggregationInput[]
    by: VisitorsScalarFieldEnum[] | VisitorsScalarFieldEnum
    having?: visitorsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VisitorsCountAggregateInputType | true
    _avg?: VisitorsAvgAggregateInputType
    _sum?: VisitorsSumAggregateInputType
    _min?: VisitorsMinAggregateInputType
    _max?: VisitorsMaxAggregateInputType
  }

  export type VisitorsGroupByOutputType = {
    id: number
    visitor_name: string
    category: string
    purpose: string
    visit_date: Date
    lab_id: number
    student_number: string | null
    cellphone_number: string | null
    sace_number: string | null
    id_number_encrypted: string | null
    _count: VisitorsCountAggregateOutputType | null
    _avg: VisitorsAvgAggregateOutputType | null
    _sum: VisitorsSumAggregateOutputType | null
    _min: VisitorsMinAggregateOutputType | null
    _max: VisitorsMaxAggregateOutputType | null
  }

  type GetVisitorsGroupByPayload<T extends visitorsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VisitorsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VisitorsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VisitorsGroupByOutputType[P]>
            : GetScalarType<T[P], VisitorsGroupByOutputType[P]>
        }
      >
    >


  export type visitorsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    visitor_name?: boolean
    category?: boolean
    purpose?: boolean
    visit_date?: boolean
    lab_id?: boolean
    student_number?: boolean
    cellphone_number?: boolean
    sace_number?: boolean
    id_number_encrypted?: boolean
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["visitors"]>

  export type visitorsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    visitor_name?: boolean
    category?: boolean
    purpose?: boolean
    visit_date?: boolean
    lab_id?: boolean
    student_number?: boolean
    cellphone_number?: boolean
    sace_number?: boolean
    id_number_encrypted?: boolean
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["visitors"]>

  export type visitorsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    visitor_name?: boolean
    category?: boolean
    purpose?: boolean
    visit_date?: boolean
    lab_id?: boolean
    student_number?: boolean
    cellphone_number?: boolean
    sace_number?: boolean
    id_number_encrypted?: boolean
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["visitors"]>

  export type visitorsSelectScalar = {
    id?: boolean
    visitor_name?: boolean
    category?: boolean
    purpose?: boolean
    visit_date?: boolean
    lab_id?: boolean
    student_number?: boolean
    cellphone_number?: boolean
    sace_number?: boolean
    id_number_encrypted?: boolean
  }

  export type visitorsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "visitor_name" | "category" | "purpose" | "visit_date" | "lab_id" | "student_number" | "cellphone_number" | "sace_number" | "id_number_encrypted", ExtArgs["result"]["visitors"]>
  export type visitorsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }
  export type visitorsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }
  export type visitorsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }

  export type $visitorsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "visitors"
    objects: {
      labs: Prisma.$labsPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      visitor_name: string
      category: string
      purpose: string
      visit_date: Date
      lab_id: number
      student_number: string | null
      cellphone_number: string | null
      sace_number: string | null
      id_number_encrypted: string | null
    }, ExtArgs["result"]["visitors"]>
    composites: {}
  }

  type visitorsGetPayload<S extends boolean | null | undefined | visitorsDefaultArgs> = $Result.GetResult<Prisma.$visitorsPayload, S>

  type visitorsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<visitorsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VisitorsCountAggregateInputType | true
    }

  export interface visitorsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['visitors'], meta: { name: 'visitors' } }
    /**
     * Find zero or one Visitors that matches the filter.
     * @param {visitorsFindUniqueArgs} args - Arguments to find a Visitors
     * @example
     * // Get one Visitors
     * const visitors = await prisma.visitors.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends visitorsFindUniqueArgs>(args: SelectSubset<T, visitorsFindUniqueArgs<ExtArgs>>): Prisma__visitorsClient<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Visitors that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {visitorsFindUniqueOrThrowArgs} args - Arguments to find a Visitors
     * @example
     * // Get one Visitors
     * const visitors = await prisma.visitors.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends visitorsFindUniqueOrThrowArgs>(args: SelectSubset<T, visitorsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__visitorsClient<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Visitors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {visitorsFindFirstArgs} args - Arguments to find a Visitors
     * @example
     * // Get one Visitors
     * const visitors = await prisma.visitors.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends visitorsFindFirstArgs>(args?: SelectSubset<T, visitorsFindFirstArgs<ExtArgs>>): Prisma__visitorsClient<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Visitors that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {visitorsFindFirstOrThrowArgs} args - Arguments to find a Visitors
     * @example
     * // Get one Visitors
     * const visitors = await prisma.visitors.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends visitorsFindFirstOrThrowArgs>(args?: SelectSubset<T, visitorsFindFirstOrThrowArgs<ExtArgs>>): Prisma__visitorsClient<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Visitors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {visitorsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Visitors
     * const visitors = await prisma.visitors.findMany()
     * 
     * // Get first 10 Visitors
     * const visitors = await prisma.visitors.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const visitorsWithIdOnly = await prisma.visitors.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends visitorsFindManyArgs>(args?: SelectSubset<T, visitorsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Visitors.
     * @param {visitorsCreateArgs} args - Arguments to create a Visitors.
     * @example
     * // Create one Visitors
     * const Visitors = await prisma.visitors.create({
     *   data: {
     *     // ... data to create a Visitors
     *   }
     * })
     * 
     */
    create<T extends visitorsCreateArgs>(args: SelectSubset<T, visitorsCreateArgs<ExtArgs>>): Prisma__visitorsClient<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Visitors.
     * @param {visitorsCreateManyArgs} args - Arguments to create many Visitors.
     * @example
     * // Create many Visitors
     * const visitors = await prisma.visitors.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends visitorsCreateManyArgs>(args?: SelectSubset<T, visitorsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Visitors and returns the data saved in the database.
     * @param {visitorsCreateManyAndReturnArgs} args - Arguments to create many Visitors.
     * @example
     * // Create many Visitors
     * const visitors = await prisma.visitors.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Visitors and only return the `id`
     * const visitorsWithIdOnly = await prisma.visitors.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends visitorsCreateManyAndReturnArgs>(args?: SelectSubset<T, visitorsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Visitors.
     * @param {visitorsDeleteArgs} args - Arguments to delete one Visitors.
     * @example
     * // Delete one Visitors
     * const Visitors = await prisma.visitors.delete({
     *   where: {
     *     // ... filter to delete one Visitors
     *   }
     * })
     * 
     */
    delete<T extends visitorsDeleteArgs>(args: SelectSubset<T, visitorsDeleteArgs<ExtArgs>>): Prisma__visitorsClient<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Visitors.
     * @param {visitorsUpdateArgs} args - Arguments to update one Visitors.
     * @example
     * // Update one Visitors
     * const visitors = await prisma.visitors.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends visitorsUpdateArgs>(args: SelectSubset<T, visitorsUpdateArgs<ExtArgs>>): Prisma__visitorsClient<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Visitors.
     * @param {visitorsDeleteManyArgs} args - Arguments to filter Visitors to delete.
     * @example
     * // Delete a few Visitors
     * const { count } = await prisma.visitors.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends visitorsDeleteManyArgs>(args?: SelectSubset<T, visitorsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Visitors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {visitorsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Visitors
     * const visitors = await prisma.visitors.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends visitorsUpdateManyArgs>(args: SelectSubset<T, visitorsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Visitors and returns the data updated in the database.
     * @param {visitorsUpdateManyAndReturnArgs} args - Arguments to update many Visitors.
     * @example
     * // Update many Visitors
     * const visitors = await prisma.visitors.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Visitors and only return the `id`
     * const visitorsWithIdOnly = await prisma.visitors.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends visitorsUpdateManyAndReturnArgs>(args: SelectSubset<T, visitorsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Visitors.
     * @param {visitorsUpsertArgs} args - Arguments to update or create a Visitors.
     * @example
     * // Update or create a Visitors
     * const visitors = await prisma.visitors.upsert({
     *   create: {
     *     // ... data to create a Visitors
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Visitors we want to update
     *   }
     * })
     */
    upsert<T extends visitorsUpsertArgs>(args: SelectSubset<T, visitorsUpsertArgs<ExtArgs>>): Prisma__visitorsClient<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Visitors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {visitorsCountArgs} args - Arguments to filter Visitors to count.
     * @example
     * // Count the number of Visitors
     * const count = await prisma.visitors.count({
     *   where: {
     *     // ... the filter for the Visitors we want to count
     *   }
     * })
    **/
    count<T extends visitorsCountArgs>(
      args?: Subset<T, visitorsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VisitorsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Visitors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VisitorsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VisitorsAggregateArgs>(args: Subset<T, VisitorsAggregateArgs>): Prisma.PrismaPromise<GetVisitorsAggregateType<T>>

    /**
     * Group by Visitors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {visitorsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends visitorsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: visitorsGroupByArgs['orderBy'] }
        : { orderBy?: visitorsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, visitorsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVisitorsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the visitors model
   */
  readonly fields: visitorsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for visitors.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__visitorsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    labs<T extends labsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, labsDefaultArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the visitors model
   */
  interface visitorsFieldRefs {
    readonly id: FieldRef<"visitors", 'Int'>
    readonly visitor_name: FieldRef<"visitors", 'String'>
    readonly category: FieldRef<"visitors", 'String'>
    readonly purpose: FieldRef<"visitors", 'String'>
    readonly visit_date: FieldRef<"visitors", 'DateTime'>
    readonly lab_id: FieldRef<"visitors", 'Int'>
    readonly student_number: FieldRef<"visitors", 'String'>
    readonly cellphone_number: FieldRef<"visitors", 'String'>
    readonly sace_number: FieldRef<"visitors", 'String'>
    readonly id_number_encrypted: FieldRef<"visitors", 'String'>
  }
    

  // Custom InputTypes
  /**
   * visitors findUnique
   */
  export type visitorsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
    /**
     * Filter, which visitors to fetch.
     */
    where: visitorsWhereUniqueInput
  }

  /**
   * visitors findUniqueOrThrow
   */
  export type visitorsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
    /**
     * Filter, which visitors to fetch.
     */
    where: visitorsWhereUniqueInput
  }

  /**
   * visitors findFirst
   */
  export type visitorsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
    /**
     * Filter, which visitors to fetch.
     */
    where?: visitorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of visitors to fetch.
     */
    orderBy?: visitorsOrderByWithRelationInput | visitorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for visitors.
     */
    cursor?: visitorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` visitors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` visitors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of visitors.
     */
    distinct?: VisitorsScalarFieldEnum | VisitorsScalarFieldEnum[]
  }

  /**
   * visitors findFirstOrThrow
   */
  export type visitorsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
    /**
     * Filter, which visitors to fetch.
     */
    where?: visitorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of visitors to fetch.
     */
    orderBy?: visitorsOrderByWithRelationInput | visitorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for visitors.
     */
    cursor?: visitorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` visitors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` visitors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of visitors.
     */
    distinct?: VisitorsScalarFieldEnum | VisitorsScalarFieldEnum[]
  }

  /**
   * visitors findMany
   */
  export type visitorsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
    /**
     * Filter, which visitors to fetch.
     */
    where?: visitorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of visitors to fetch.
     */
    orderBy?: visitorsOrderByWithRelationInput | visitorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing visitors.
     */
    cursor?: visitorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` visitors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` visitors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of visitors.
     */
    distinct?: VisitorsScalarFieldEnum | VisitorsScalarFieldEnum[]
  }

  /**
   * visitors create
   */
  export type visitorsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
    /**
     * The data needed to create a visitors.
     */
    data: XOR<visitorsCreateInput, visitorsUncheckedCreateInput>
  }

  /**
   * visitors createMany
   */
  export type visitorsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many visitors.
     */
    data: visitorsCreateManyInput | visitorsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * visitors createManyAndReturn
   */
  export type visitorsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * The data used to create many visitors.
     */
    data: visitorsCreateManyInput | visitorsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * visitors update
   */
  export type visitorsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
    /**
     * The data needed to update a visitors.
     */
    data: XOR<visitorsUpdateInput, visitorsUncheckedUpdateInput>
    /**
     * Choose, which visitors to update.
     */
    where: visitorsWhereUniqueInput
  }

  /**
   * visitors updateMany
   */
  export type visitorsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update visitors.
     */
    data: XOR<visitorsUpdateManyMutationInput, visitorsUncheckedUpdateManyInput>
    /**
     * Filter which visitors to update
     */
    where?: visitorsWhereInput
    /**
     * Limit how many visitors to update.
     */
    limit?: number
  }

  /**
   * visitors updateManyAndReturn
   */
  export type visitorsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * The data used to update visitors.
     */
    data: XOR<visitorsUpdateManyMutationInput, visitorsUncheckedUpdateManyInput>
    /**
     * Filter which visitors to update
     */
    where?: visitorsWhereInput
    /**
     * Limit how many visitors to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * visitors upsert
   */
  export type visitorsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
    /**
     * The filter to search for the visitors to update in case it exists.
     */
    where: visitorsWhereUniqueInput
    /**
     * In case the visitors found by the `where` argument doesn't exist, create a new visitors with this data.
     */
    create: XOR<visitorsCreateInput, visitorsUncheckedCreateInput>
    /**
     * In case the visitors was found with the provided `where` argument, update it with this data.
     */
    update: XOR<visitorsUpdateInput, visitorsUncheckedUpdateInput>
  }

  /**
   * visitors delete
   */
  export type visitorsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
    /**
     * Filter which visitors to delete.
     */
    where: visitorsWhereUniqueInput
  }

  /**
   * visitors deleteMany
   */
  export type visitorsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which visitors to delete
     */
    where?: visitorsWhereInput
    /**
     * Limit how many visitors to delete.
     */
    limit?: number
  }

  /**
   * visitors without action
   */
  export type visitorsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
  }


  /**
   * Model activity_logs
   */

  export type AggregateActivity_logs = {
    _count: Activity_logsCountAggregateOutputType | null
    _avg: Activity_logsAvgAggregateOutputType | null
    _sum: Activity_logsSumAggregateOutputType | null
    _min: Activity_logsMinAggregateOutputType | null
    _max: Activity_logsMaxAggregateOutputType | null
  }

  export type Activity_logsAvgAggregateOutputType = {
    id: number | null
    user_id: number | null
    entity_id: number | null
  }

  export type Activity_logsSumAggregateOutputType = {
    id: number | null
    user_id: number | null
    entity_id: number | null
  }

  export type Activity_logsMinAggregateOutputType = {
    id: number | null
    user_id: number | null
    actor_name: string | null
    actor_role: string | null
    action: string | null
    entity_type: string | null
    entity_id: number | null
    entity_label: string | null
    timestamp: Date | null
  }

  export type Activity_logsMaxAggregateOutputType = {
    id: number | null
    user_id: number | null
    actor_name: string | null
    actor_role: string | null
    action: string | null
    entity_type: string | null
    entity_id: number | null
    entity_label: string | null
    timestamp: Date | null
  }

  export type Activity_logsCountAggregateOutputType = {
    id: number
    user_id: number
    actor_name: number
    actor_role: number
    action: number
    entity_type: number
    entity_id: number
    entity_label: number
    timestamp: number
    _all: number
  }


  export type Activity_logsAvgAggregateInputType = {
    id?: true
    user_id?: true
    entity_id?: true
  }

  export type Activity_logsSumAggregateInputType = {
    id?: true
    user_id?: true
    entity_id?: true
  }

  export type Activity_logsMinAggregateInputType = {
    id?: true
    user_id?: true
    actor_name?: true
    actor_role?: true
    action?: true
    entity_type?: true
    entity_id?: true
    entity_label?: true
    timestamp?: true
  }

  export type Activity_logsMaxAggregateInputType = {
    id?: true
    user_id?: true
    actor_name?: true
    actor_role?: true
    action?: true
    entity_type?: true
    entity_id?: true
    entity_label?: true
    timestamp?: true
  }

  export type Activity_logsCountAggregateInputType = {
    id?: true
    user_id?: true
    actor_name?: true
    actor_role?: true
    action?: true
    entity_type?: true
    entity_id?: true
    entity_label?: true
    timestamp?: true
    _all?: true
  }

  export type Activity_logsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which activity_logs to aggregate.
     */
    where?: activity_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of activity_logs to fetch.
     */
    orderBy?: activity_logsOrderByWithRelationInput | activity_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: activity_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` activity_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` activity_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned activity_logs
    **/
    _count?: true | Activity_logsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Activity_logsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Activity_logsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Activity_logsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Activity_logsMaxAggregateInputType
  }

  export type GetActivity_logsAggregateType<T extends Activity_logsAggregateArgs> = {
        [P in keyof T & keyof AggregateActivity_logs]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateActivity_logs[P]>
      : GetScalarType<T[P], AggregateActivity_logs[P]>
  }




  export type activity_logsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: activity_logsWhereInput
    orderBy?: activity_logsOrderByWithAggregationInput | activity_logsOrderByWithAggregationInput[]
    by: Activity_logsScalarFieldEnum[] | Activity_logsScalarFieldEnum
    having?: activity_logsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Activity_logsCountAggregateInputType | true
    _avg?: Activity_logsAvgAggregateInputType
    _sum?: Activity_logsSumAggregateInputType
    _min?: Activity_logsMinAggregateInputType
    _max?: Activity_logsMaxAggregateInputType
  }

  export type Activity_logsGroupByOutputType = {
    id: number
    user_id: number | null
    actor_name: string
    actor_role: string
    action: string
    entity_type: string
    entity_id: number | null
    entity_label: string | null
    timestamp: Date
    _count: Activity_logsCountAggregateOutputType | null
    _avg: Activity_logsAvgAggregateOutputType | null
    _sum: Activity_logsSumAggregateOutputType | null
    _min: Activity_logsMinAggregateOutputType | null
    _max: Activity_logsMaxAggregateOutputType | null
  }

  type GetActivity_logsGroupByPayload<T extends activity_logsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Activity_logsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Activity_logsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Activity_logsGroupByOutputType[P]>
            : GetScalarType<T[P], Activity_logsGroupByOutputType[P]>
        }
      >
    >


  export type activity_logsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    actor_name?: boolean
    actor_role?: boolean
    action?: boolean
    entity_type?: boolean
    entity_id?: boolean
    entity_label?: boolean
    timestamp?: boolean
    users?: boolean | activity_logs$usersArgs<ExtArgs>
  }, ExtArgs["result"]["activity_logs"]>

  export type activity_logsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    actor_name?: boolean
    actor_role?: boolean
    action?: boolean
    entity_type?: boolean
    entity_id?: boolean
    entity_label?: boolean
    timestamp?: boolean
    users?: boolean | activity_logs$usersArgs<ExtArgs>
  }, ExtArgs["result"]["activity_logs"]>

  export type activity_logsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    actor_name?: boolean
    actor_role?: boolean
    action?: boolean
    entity_type?: boolean
    entity_id?: boolean
    entity_label?: boolean
    timestamp?: boolean
    users?: boolean | activity_logs$usersArgs<ExtArgs>
  }, ExtArgs["result"]["activity_logs"]>

  export type activity_logsSelectScalar = {
    id?: boolean
    user_id?: boolean
    actor_name?: boolean
    actor_role?: boolean
    action?: boolean
    entity_type?: boolean
    entity_id?: boolean
    entity_label?: boolean
    timestamp?: boolean
  }

  export type activity_logsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "actor_name" | "actor_role" | "action" | "entity_type" | "entity_id" | "entity_label" | "timestamp", ExtArgs["result"]["activity_logs"]>
  export type activity_logsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | activity_logs$usersArgs<ExtArgs>
  }
  export type activity_logsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | activity_logs$usersArgs<ExtArgs>
  }
  export type activity_logsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | activity_logs$usersArgs<ExtArgs>
  }

  export type $activity_logsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "activity_logs"
    objects: {
      users: Prisma.$usersPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      user_id: number | null
      actor_name: string
      actor_role: string
      action: string
      entity_type: string
      entity_id: number | null
      entity_label: string | null
      timestamp: Date
    }, ExtArgs["result"]["activity_logs"]>
    composites: {}
  }

  type activity_logsGetPayload<S extends boolean | null | undefined | activity_logsDefaultArgs> = $Result.GetResult<Prisma.$activity_logsPayload, S>

  type activity_logsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<activity_logsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Activity_logsCountAggregateInputType | true
    }

  export interface activity_logsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['activity_logs'], meta: { name: 'activity_logs' } }
    /**
     * Find zero or one Activity_logs that matches the filter.
     * @param {activity_logsFindUniqueArgs} args - Arguments to find a Activity_logs
     * @example
     * // Get one Activity_logs
     * const activity_logs = await prisma.activity_logs.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends activity_logsFindUniqueArgs>(args: SelectSubset<T, activity_logsFindUniqueArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Activity_logs that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {activity_logsFindUniqueOrThrowArgs} args - Arguments to find a Activity_logs
     * @example
     * // Get one Activity_logs
     * const activity_logs = await prisma.activity_logs.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends activity_logsFindUniqueOrThrowArgs>(args: SelectSubset<T, activity_logsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Activity_logs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsFindFirstArgs} args - Arguments to find a Activity_logs
     * @example
     * // Get one Activity_logs
     * const activity_logs = await prisma.activity_logs.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends activity_logsFindFirstArgs>(args?: SelectSubset<T, activity_logsFindFirstArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Activity_logs that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsFindFirstOrThrowArgs} args - Arguments to find a Activity_logs
     * @example
     * // Get one Activity_logs
     * const activity_logs = await prisma.activity_logs.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends activity_logsFindFirstOrThrowArgs>(args?: SelectSubset<T, activity_logsFindFirstOrThrowArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Activity_logs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Activity_logs
     * const activity_logs = await prisma.activity_logs.findMany()
     * 
     * // Get first 10 Activity_logs
     * const activity_logs = await prisma.activity_logs.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const activity_logsWithIdOnly = await prisma.activity_logs.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends activity_logsFindManyArgs>(args?: SelectSubset<T, activity_logsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Activity_logs.
     * @param {activity_logsCreateArgs} args - Arguments to create a Activity_logs.
     * @example
     * // Create one Activity_logs
     * const Activity_logs = await prisma.activity_logs.create({
     *   data: {
     *     // ... data to create a Activity_logs
     *   }
     * })
     * 
     */
    create<T extends activity_logsCreateArgs>(args: SelectSubset<T, activity_logsCreateArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Activity_logs.
     * @param {activity_logsCreateManyArgs} args - Arguments to create many Activity_logs.
     * @example
     * // Create many Activity_logs
     * const activity_logs = await prisma.activity_logs.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends activity_logsCreateManyArgs>(args?: SelectSubset<T, activity_logsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Activity_logs and returns the data saved in the database.
     * @param {activity_logsCreateManyAndReturnArgs} args - Arguments to create many Activity_logs.
     * @example
     * // Create many Activity_logs
     * const activity_logs = await prisma.activity_logs.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Activity_logs and only return the `id`
     * const activity_logsWithIdOnly = await prisma.activity_logs.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends activity_logsCreateManyAndReturnArgs>(args?: SelectSubset<T, activity_logsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Activity_logs.
     * @param {activity_logsDeleteArgs} args - Arguments to delete one Activity_logs.
     * @example
     * // Delete one Activity_logs
     * const Activity_logs = await prisma.activity_logs.delete({
     *   where: {
     *     // ... filter to delete one Activity_logs
     *   }
     * })
     * 
     */
    delete<T extends activity_logsDeleteArgs>(args: SelectSubset<T, activity_logsDeleteArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Activity_logs.
     * @param {activity_logsUpdateArgs} args - Arguments to update one Activity_logs.
     * @example
     * // Update one Activity_logs
     * const activity_logs = await prisma.activity_logs.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends activity_logsUpdateArgs>(args: SelectSubset<T, activity_logsUpdateArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Activity_logs.
     * @param {activity_logsDeleteManyArgs} args - Arguments to filter Activity_logs to delete.
     * @example
     * // Delete a few Activity_logs
     * const { count } = await prisma.activity_logs.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends activity_logsDeleteManyArgs>(args?: SelectSubset<T, activity_logsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Activity_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Activity_logs
     * const activity_logs = await prisma.activity_logs.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends activity_logsUpdateManyArgs>(args: SelectSubset<T, activity_logsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Activity_logs and returns the data updated in the database.
     * @param {activity_logsUpdateManyAndReturnArgs} args - Arguments to update many Activity_logs.
     * @example
     * // Update many Activity_logs
     * const activity_logs = await prisma.activity_logs.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Activity_logs and only return the `id`
     * const activity_logsWithIdOnly = await prisma.activity_logs.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends activity_logsUpdateManyAndReturnArgs>(args: SelectSubset<T, activity_logsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Activity_logs.
     * @param {activity_logsUpsertArgs} args - Arguments to update or create a Activity_logs.
     * @example
     * // Update or create a Activity_logs
     * const activity_logs = await prisma.activity_logs.upsert({
     *   create: {
     *     // ... data to create a Activity_logs
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Activity_logs we want to update
     *   }
     * })
     */
    upsert<T extends activity_logsUpsertArgs>(args: SelectSubset<T, activity_logsUpsertArgs<ExtArgs>>): Prisma__activity_logsClient<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Activity_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsCountArgs} args - Arguments to filter Activity_logs to count.
     * @example
     * // Count the number of Activity_logs
     * const count = await prisma.activity_logs.count({
     *   where: {
     *     // ... the filter for the Activity_logs we want to count
     *   }
     * })
    **/
    count<T extends activity_logsCountArgs>(
      args?: Subset<T, activity_logsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Activity_logsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Activity_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Activity_logsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Activity_logsAggregateArgs>(args: Subset<T, Activity_logsAggregateArgs>): Prisma.PrismaPromise<GetActivity_logsAggregateType<T>>

    /**
     * Group by Activity_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {activity_logsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends activity_logsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: activity_logsGroupByArgs['orderBy'] }
        : { orderBy?: activity_logsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, activity_logsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetActivity_logsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the activity_logs model
   */
  readonly fields: activity_logsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for activity_logs.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__activity_logsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends activity_logs$usersArgs<ExtArgs> = {}>(args?: Subset<T, activity_logs$usersArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the activity_logs model
   */
  interface activity_logsFieldRefs {
    readonly id: FieldRef<"activity_logs", 'Int'>
    readonly user_id: FieldRef<"activity_logs", 'Int'>
    readonly actor_name: FieldRef<"activity_logs", 'String'>
    readonly actor_role: FieldRef<"activity_logs", 'String'>
    readonly action: FieldRef<"activity_logs", 'String'>
    readonly entity_type: FieldRef<"activity_logs", 'String'>
    readonly entity_id: FieldRef<"activity_logs", 'Int'>
    readonly entity_label: FieldRef<"activity_logs", 'String'>
    readonly timestamp: FieldRef<"activity_logs", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * activity_logs findUnique
   */
  export type activity_logsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
    /**
     * Filter, which activity_logs to fetch.
     */
    where: activity_logsWhereUniqueInput
  }

  /**
   * activity_logs findUniqueOrThrow
   */
  export type activity_logsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
    /**
     * Filter, which activity_logs to fetch.
     */
    where: activity_logsWhereUniqueInput
  }

  /**
   * activity_logs findFirst
   */
  export type activity_logsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
    /**
     * Filter, which activity_logs to fetch.
     */
    where?: activity_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of activity_logs to fetch.
     */
    orderBy?: activity_logsOrderByWithRelationInput | activity_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for activity_logs.
     */
    cursor?: activity_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` activity_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` activity_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of activity_logs.
     */
    distinct?: Activity_logsScalarFieldEnum | Activity_logsScalarFieldEnum[]
  }

  /**
   * activity_logs findFirstOrThrow
   */
  export type activity_logsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
    /**
     * Filter, which activity_logs to fetch.
     */
    where?: activity_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of activity_logs to fetch.
     */
    orderBy?: activity_logsOrderByWithRelationInput | activity_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for activity_logs.
     */
    cursor?: activity_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` activity_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` activity_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of activity_logs.
     */
    distinct?: Activity_logsScalarFieldEnum | Activity_logsScalarFieldEnum[]
  }

  /**
   * activity_logs findMany
   */
  export type activity_logsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
    /**
     * Filter, which activity_logs to fetch.
     */
    where?: activity_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of activity_logs to fetch.
     */
    orderBy?: activity_logsOrderByWithRelationInput | activity_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing activity_logs.
     */
    cursor?: activity_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` activity_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` activity_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of activity_logs.
     */
    distinct?: Activity_logsScalarFieldEnum | Activity_logsScalarFieldEnum[]
  }

  /**
   * activity_logs create
   */
  export type activity_logsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
    /**
     * The data needed to create a activity_logs.
     */
    data: XOR<activity_logsCreateInput, activity_logsUncheckedCreateInput>
  }

  /**
   * activity_logs createMany
   */
  export type activity_logsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many activity_logs.
     */
    data: activity_logsCreateManyInput | activity_logsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * activity_logs createManyAndReturn
   */
  export type activity_logsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * The data used to create many activity_logs.
     */
    data: activity_logsCreateManyInput | activity_logsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * activity_logs update
   */
  export type activity_logsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
    /**
     * The data needed to update a activity_logs.
     */
    data: XOR<activity_logsUpdateInput, activity_logsUncheckedUpdateInput>
    /**
     * Choose, which activity_logs to update.
     */
    where: activity_logsWhereUniqueInput
  }

  /**
   * activity_logs updateMany
   */
  export type activity_logsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update activity_logs.
     */
    data: XOR<activity_logsUpdateManyMutationInput, activity_logsUncheckedUpdateManyInput>
    /**
     * Filter which activity_logs to update
     */
    where?: activity_logsWhereInput
    /**
     * Limit how many activity_logs to update.
     */
    limit?: number
  }

  /**
   * activity_logs updateManyAndReturn
   */
  export type activity_logsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * The data used to update activity_logs.
     */
    data: XOR<activity_logsUpdateManyMutationInput, activity_logsUncheckedUpdateManyInput>
    /**
     * Filter which activity_logs to update
     */
    where?: activity_logsWhereInput
    /**
     * Limit how many activity_logs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * activity_logs upsert
   */
  export type activity_logsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
    /**
     * The filter to search for the activity_logs to update in case it exists.
     */
    where: activity_logsWhereUniqueInput
    /**
     * In case the activity_logs found by the `where` argument doesn't exist, create a new activity_logs with this data.
     */
    create: XOR<activity_logsCreateInput, activity_logsUncheckedCreateInput>
    /**
     * In case the activity_logs was found with the provided `where` argument, update it with this data.
     */
    update: XOR<activity_logsUpdateInput, activity_logsUncheckedUpdateInput>
  }

  /**
   * activity_logs delete
   */
  export type activity_logsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
    /**
     * Filter which activity_logs to delete.
     */
    where: activity_logsWhereUniqueInput
  }

  /**
   * activity_logs deleteMany
   */
  export type activity_logsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which activity_logs to delete
     */
    where?: activity_logsWhereInput
    /**
     * Limit how many activity_logs to delete.
     */
    limit?: number
  }

  /**
   * activity_logs.users
   */
  export type activity_logs$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    where?: usersWhereInput
  }

  /**
   * activity_logs without action
   */
  export type activity_logsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
  }


  /**
   * Model alembic_version
   */

  export type AggregateAlembic_version = {
    _count: Alembic_versionCountAggregateOutputType | null
    _min: Alembic_versionMinAggregateOutputType | null
    _max: Alembic_versionMaxAggregateOutputType | null
  }

  export type Alembic_versionMinAggregateOutputType = {
    version_num: string | null
  }

  export type Alembic_versionMaxAggregateOutputType = {
    version_num: string | null
  }

  export type Alembic_versionCountAggregateOutputType = {
    version_num: number
    _all: number
  }


  export type Alembic_versionMinAggregateInputType = {
    version_num?: true
  }

  export type Alembic_versionMaxAggregateInputType = {
    version_num?: true
  }

  export type Alembic_versionCountAggregateInputType = {
    version_num?: true
    _all?: true
  }

  export type Alembic_versionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which alembic_version to aggregate.
     */
    where?: alembic_versionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of alembic_versions to fetch.
     */
    orderBy?: alembic_versionOrderByWithRelationInput | alembic_versionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: alembic_versionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` alembic_versions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` alembic_versions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned alembic_versions
    **/
    _count?: true | Alembic_versionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Alembic_versionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Alembic_versionMaxAggregateInputType
  }

  export type GetAlembic_versionAggregateType<T extends Alembic_versionAggregateArgs> = {
        [P in keyof T & keyof AggregateAlembic_version]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAlembic_version[P]>
      : GetScalarType<T[P], AggregateAlembic_version[P]>
  }




  export type alembic_versionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: alembic_versionWhereInput
    orderBy?: alembic_versionOrderByWithAggregationInput | alembic_versionOrderByWithAggregationInput[]
    by: Alembic_versionScalarFieldEnum[] | Alembic_versionScalarFieldEnum
    having?: alembic_versionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Alembic_versionCountAggregateInputType | true
    _min?: Alembic_versionMinAggregateInputType
    _max?: Alembic_versionMaxAggregateInputType
  }

  export type Alembic_versionGroupByOutputType = {
    version_num: string
    _count: Alembic_versionCountAggregateOutputType | null
    _min: Alembic_versionMinAggregateOutputType | null
    _max: Alembic_versionMaxAggregateOutputType | null
  }

  type GetAlembic_versionGroupByPayload<T extends alembic_versionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Alembic_versionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Alembic_versionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Alembic_versionGroupByOutputType[P]>
            : GetScalarType<T[P], Alembic_versionGroupByOutputType[P]>
        }
      >
    >


  export type alembic_versionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    version_num?: boolean
  }, ExtArgs["result"]["alembic_version"]>

  export type alembic_versionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    version_num?: boolean
  }, ExtArgs["result"]["alembic_version"]>

  export type alembic_versionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    version_num?: boolean
  }, ExtArgs["result"]["alembic_version"]>

  export type alembic_versionSelectScalar = {
    version_num?: boolean
  }

  export type alembic_versionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"version_num", ExtArgs["result"]["alembic_version"]>

  export type $alembic_versionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "alembic_version"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      version_num: string
    }, ExtArgs["result"]["alembic_version"]>
    composites: {}
  }

  type alembic_versionGetPayload<S extends boolean | null | undefined | alembic_versionDefaultArgs> = $Result.GetResult<Prisma.$alembic_versionPayload, S>

  type alembic_versionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<alembic_versionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Alembic_versionCountAggregateInputType | true
    }

  export interface alembic_versionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['alembic_version'], meta: { name: 'alembic_version' } }
    /**
     * Find zero or one Alembic_version that matches the filter.
     * @param {alembic_versionFindUniqueArgs} args - Arguments to find a Alembic_version
     * @example
     * // Get one Alembic_version
     * const alembic_version = await prisma.alembic_version.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends alembic_versionFindUniqueArgs>(args: SelectSubset<T, alembic_versionFindUniqueArgs<ExtArgs>>): Prisma__alembic_versionClient<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Alembic_version that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {alembic_versionFindUniqueOrThrowArgs} args - Arguments to find a Alembic_version
     * @example
     * // Get one Alembic_version
     * const alembic_version = await prisma.alembic_version.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends alembic_versionFindUniqueOrThrowArgs>(args: SelectSubset<T, alembic_versionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__alembic_versionClient<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Alembic_version that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {alembic_versionFindFirstArgs} args - Arguments to find a Alembic_version
     * @example
     * // Get one Alembic_version
     * const alembic_version = await prisma.alembic_version.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends alembic_versionFindFirstArgs>(args?: SelectSubset<T, alembic_versionFindFirstArgs<ExtArgs>>): Prisma__alembic_versionClient<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Alembic_version that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {alembic_versionFindFirstOrThrowArgs} args - Arguments to find a Alembic_version
     * @example
     * // Get one Alembic_version
     * const alembic_version = await prisma.alembic_version.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends alembic_versionFindFirstOrThrowArgs>(args?: SelectSubset<T, alembic_versionFindFirstOrThrowArgs<ExtArgs>>): Prisma__alembic_versionClient<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Alembic_versions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {alembic_versionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Alembic_versions
     * const alembic_versions = await prisma.alembic_version.findMany()
     * 
     * // Get first 10 Alembic_versions
     * const alembic_versions = await prisma.alembic_version.findMany({ take: 10 })
     * 
     * // Only select the `version_num`
     * const alembic_versionWithVersion_numOnly = await prisma.alembic_version.findMany({ select: { version_num: true } })
     * 
     */
    findMany<T extends alembic_versionFindManyArgs>(args?: SelectSubset<T, alembic_versionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Alembic_version.
     * @param {alembic_versionCreateArgs} args - Arguments to create a Alembic_version.
     * @example
     * // Create one Alembic_version
     * const Alembic_version = await prisma.alembic_version.create({
     *   data: {
     *     // ... data to create a Alembic_version
     *   }
     * })
     * 
     */
    create<T extends alembic_versionCreateArgs>(args: SelectSubset<T, alembic_versionCreateArgs<ExtArgs>>): Prisma__alembic_versionClient<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Alembic_versions.
     * @param {alembic_versionCreateManyArgs} args - Arguments to create many Alembic_versions.
     * @example
     * // Create many Alembic_versions
     * const alembic_version = await prisma.alembic_version.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends alembic_versionCreateManyArgs>(args?: SelectSubset<T, alembic_versionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Alembic_versions and returns the data saved in the database.
     * @param {alembic_versionCreateManyAndReturnArgs} args - Arguments to create many Alembic_versions.
     * @example
     * // Create many Alembic_versions
     * const alembic_version = await prisma.alembic_version.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Alembic_versions and only return the `version_num`
     * const alembic_versionWithVersion_numOnly = await prisma.alembic_version.createManyAndReturn({
     *   select: { version_num: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends alembic_versionCreateManyAndReturnArgs>(args?: SelectSubset<T, alembic_versionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Alembic_version.
     * @param {alembic_versionDeleteArgs} args - Arguments to delete one Alembic_version.
     * @example
     * // Delete one Alembic_version
     * const Alembic_version = await prisma.alembic_version.delete({
     *   where: {
     *     // ... filter to delete one Alembic_version
     *   }
     * })
     * 
     */
    delete<T extends alembic_versionDeleteArgs>(args: SelectSubset<T, alembic_versionDeleteArgs<ExtArgs>>): Prisma__alembic_versionClient<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Alembic_version.
     * @param {alembic_versionUpdateArgs} args - Arguments to update one Alembic_version.
     * @example
     * // Update one Alembic_version
     * const alembic_version = await prisma.alembic_version.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends alembic_versionUpdateArgs>(args: SelectSubset<T, alembic_versionUpdateArgs<ExtArgs>>): Prisma__alembic_versionClient<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Alembic_versions.
     * @param {alembic_versionDeleteManyArgs} args - Arguments to filter Alembic_versions to delete.
     * @example
     * // Delete a few Alembic_versions
     * const { count } = await prisma.alembic_version.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends alembic_versionDeleteManyArgs>(args?: SelectSubset<T, alembic_versionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Alembic_versions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {alembic_versionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Alembic_versions
     * const alembic_version = await prisma.alembic_version.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends alembic_versionUpdateManyArgs>(args: SelectSubset<T, alembic_versionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Alembic_versions and returns the data updated in the database.
     * @param {alembic_versionUpdateManyAndReturnArgs} args - Arguments to update many Alembic_versions.
     * @example
     * // Update many Alembic_versions
     * const alembic_version = await prisma.alembic_version.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Alembic_versions and only return the `version_num`
     * const alembic_versionWithVersion_numOnly = await prisma.alembic_version.updateManyAndReturn({
     *   select: { version_num: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends alembic_versionUpdateManyAndReturnArgs>(args: SelectSubset<T, alembic_versionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Alembic_version.
     * @param {alembic_versionUpsertArgs} args - Arguments to update or create a Alembic_version.
     * @example
     * // Update or create a Alembic_version
     * const alembic_version = await prisma.alembic_version.upsert({
     *   create: {
     *     // ... data to create a Alembic_version
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Alembic_version we want to update
     *   }
     * })
     */
    upsert<T extends alembic_versionUpsertArgs>(args: SelectSubset<T, alembic_versionUpsertArgs<ExtArgs>>): Prisma__alembic_versionClient<$Result.GetResult<Prisma.$alembic_versionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Alembic_versions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {alembic_versionCountArgs} args - Arguments to filter Alembic_versions to count.
     * @example
     * // Count the number of Alembic_versions
     * const count = await prisma.alembic_version.count({
     *   where: {
     *     // ... the filter for the Alembic_versions we want to count
     *   }
     * })
    **/
    count<T extends alembic_versionCountArgs>(
      args?: Subset<T, alembic_versionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Alembic_versionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Alembic_version.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Alembic_versionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Alembic_versionAggregateArgs>(args: Subset<T, Alembic_versionAggregateArgs>): Prisma.PrismaPromise<GetAlembic_versionAggregateType<T>>

    /**
     * Group by Alembic_version.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {alembic_versionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends alembic_versionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: alembic_versionGroupByArgs['orderBy'] }
        : { orderBy?: alembic_versionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, alembic_versionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAlembic_versionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the alembic_version model
   */
  readonly fields: alembic_versionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for alembic_version.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__alembic_versionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the alembic_version model
   */
  interface alembic_versionFieldRefs {
    readonly version_num: FieldRef<"alembic_version", 'String'>
  }
    

  // Custom InputTypes
  /**
   * alembic_version findUnique
   */
  export type alembic_versionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * Filter, which alembic_version to fetch.
     */
    where: alembic_versionWhereUniqueInput
  }

  /**
   * alembic_version findUniqueOrThrow
   */
  export type alembic_versionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * Filter, which alembic_version to fetch.
     */
    where: alembic_versionWhereUniqueInput
  }

  /**
   * alembic_version findFirst
   */
  export type alembic_versionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * Filter, which alembic_version to fetch.
     */
    where?: alembic_versionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of alembic_versions to fetch.
     */
    orderBy?: alembic_versionOrderByWithRelationInput | alembic_versionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for alembic_versions.
     */
    cursor?: alembic_versionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` alembic_versions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` alembic_versions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of alembic_versions.
     */
    distinct?: Alembic_versionScalarFieldEnum | Alembic_versionScalarFieldEnum[]
  }

  /**
   * alembic_version findFirstOrThrow
   */
  export type alembic_versionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * Filter, which alembic_version to fetch.
     */
    where?: alembic_versionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of alembic_versions to fetch.
     */
    orderBy?: alembic_versionOrderByWithRelationInput | alembic_versionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for alembic_versions.
     */
    cursor?: alembic_versionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` alembic_versions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` alembic_versions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of alembic_versions.
     */
    distinct?: Alembic_versionScalarFieldEnum | Alembic_versionScalarFieldEnum[]
  }

  /**
   * alembic_version findMany
   */
  export type alembic_versionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * Filter, which alembic_versions to fetch.
     */
    where?: alembic_versionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of alembic_versions to fetch.
     */
    orderBy?: alembic_versionOrderByWithRelationInput | alembic_versionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing alembic_versions.
     */
    cursor?: alembic_versionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` alembic_versions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` alembic_versions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of alembic_versions.
     */
    distinct?: Alembic_versionScalarFieldEnum | Alembic_versionScalarFieldEnum[]
  }

  /**
   * alembic_version create
   */
  export type alembic_versionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * The data needed to create a alembic_version.
     */
    data: XOR<alembic_versionCreateInput, alembic_versionUncheckedCreateInput>
  }

  /**
   * alembic_version createMany
   */
  export type alembic_versionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many alembic_versions.
     */
    data: alembic_versionCreateManyInput | alembic_versionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * alembic_version createManyAndReturn
   */
  export type alembic_versionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * The data used to create many alembic_versions.
     */
    data: alembic_versionCreateManyInput | alembic_versionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * alembic_version update
   */
  export type alembic_versionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * The data needed to update a alembic_version.
     */
    data: XOR<alembic_versionUpdateInput, alembic_versionUncheckedUpdateInput>
    /**
     * Choose, which alembic_version to update.
     */
    where: alembic_versionWhereUniqueInput
  }

  /**
   * alembic_version updateMany
   */
  export type alembic_versionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update alembic_versions.
     */
    data: XOR<alembic_versionUpdateManyMutationInput, alembic_versionUncheckedUpdateManyInput>
    /**
     * Filter which alembic_versions to update
     */
    where?: alembic_versionWhereInput
    /**
     * Limit how many alembic_versions to update.
     */
    limit?: number
  }

  /**
   * alembic_version updateManyAndReturn
   */
  export type alembic_versionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * The data used to update alembic_versions.
     */
    data: XOR<alembic_versionUpdateManyMutationInput, alembic_versionUncheckedUpdateManyInput>
    /**
     * Filter which alembic_versions to update
     */
    where?: alembic_versionWhereInput
    /**
     * Limit how many alembic_versions to update.
     */
    limit?: number
  }

  /**
   * alembic_version upsert
   */
  export type alembic_versionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * The filter to search for the alembic_version to update in case it exists.
     */
    where: alembic_versionWhereUniqueInput
    /**
     * In case the alembic_version found by the `where` argument doesn't exist, create a new alembic_version with this data.
     */
    create: XOR<alembic_versionCreateInput, alembic_versionUncheckedCreateInput>
    /**
     * In case the alembic_version was found with the provided `where` argument, update it with this data.
     */
    update: XOR<alembic_versionUpdateInput, alembic_versionUncheckedUpdateInput>
  }

  /**
   * alembic_version delete
   */
  export type alembic_versionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
    /**
     * Filter which alembic_version to delete.
     */
    where: alembic_versionWhereUniqueInput
  }

  /**
   * alembic_version deleteMany
   */
  export type alembic_versionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which alembic_versions to delete
     */
    where?: alembic_versionWhereInput
    /**
     * Limit how many alembic_versions to delete.
     */
    limit?: number
  }

  /**
   * alembic_version without action
   */
  export type alembic_versionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the alembic_version
     */
    select?: alembic_versionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the alembic_version
     */
    omit?: alembic_versionOmit<ExtArgs> | null
  }


  /**
   * Model announcements
   */

  export type AggregateAnnouncements = {
    _count: AnnouncementsCountAggregateOutputType | null
    _avg: AnnouncementsAvgAggregateOutputType | null
    _sum: AnnouncementsSumAggregateOutputType | null
    _min: AnnouncementsMinAggregateOutputType | null
    _max: AnnouncementsMaxAggregateOutputType | null
  }

  export type AnnouncementsAvgAggregateOutputType = {
    id: number | null
    created_by: number | null
  }

  export type AnnouncementsSumAggregateOutputType = {
    id: number | null
    created_by: number | null
  }

  export type AnnouncementsMinAggregateOutputType = {
    id: number | null
    title: string | null
    message: string | null
    poster_filename: string | null
    created_by: number | null
    created_at: Date | null
    expiry_date: Date | null
  }

  export type AnnouncementsMaxAggregateOutputType = {
    id: number | null
    title: string | null
    message: string | null
    poster_filename: string | null
    created_by: number | null
    created_at: Date | null
    expiry_date: Date | null
  }

  export type AnnouncementsCountAggregateOutputType = {
    id: number
    title: number
    message: number
    poster_filename: number
    created_by: number
    created_at: number
    expiry_date: number
    _all: number
  }


  export type AnnouncementsAvgAggregateInputType = {
    id?: true
    created_by?: true
  }

  export type AnnouncementsSumAggregateInputType = {
    id?: true
    created_by?: true
  }

  export type AnnouncementsMinAggregateInputType = {
    id?: true
    title?: true
    message?: true
    poster_filename?: true
    created_by?: true
    created_at?: true
    expiry_date?: true
  }

  export type AnnouncementsMaxAggregateInputType = {
    id?: true
    title?: true
    message?: true
    poster_filename?: true
    created_by?: true
    created_at?: true
    expiry_date?: true
  }

  export type AnnouncementsCountAggregateInputType = {
    id?: true
    title?: true
    message?: true
    poster_filename?: true
    created_by?: true
    created_at?: true
    expiry_date?: true
    _all?: true
  }

  export type AnnouncementsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which announcements to aggregate.
     */
    where?: announcementsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of announcements to fetch.
     */
    orderBy?: announcementsOrderByWithRelationInput | announcementsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: announcementsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` announcements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` announcements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned announcements
    **/
    _count?: true | AnnouncementsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnnouncementsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnnouncementsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnnouncementsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnnouncementsMaxAggregateInputType
  }

  export type GetAnnouncementsAggregateType<T extends AnnouncementsAggregateArgs> = {
        [P in keyof T & keyof AggregateAnnouncements]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnnouncements[P]>
      : GetScalarType<T[P], AggregateAnnouncements[P]>
  }




  export type announcementsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: announcementsWhereInput
    orderBy?: announcementsOrderByWithAggregationInput | announcementsOrderByWithAggregationInput[]
    by: AnnouncementsScalarFieldEnum[] | AnnouncementsScalarFieldEnum
    having?: announcementsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnnouncementsCountAggregateInputType | true
    _avg?: AnnouncementsAvgAggregateInputType
    _sum?: AnnouncementsSumAggregateInputType
    _min?: AnnouncementsMinAggregateInputType
    _max?: AnnouncementsMaxAggregateInputType
  }

  export type AnnouncementsGroupByOutputType = {
    id: number
    title: string
    message: string
    poster_filename: string | null
    created_by: number
    created_at: Date | null
    expiry_date: Date
    _count: AnnouncementsCountAggregateOutputType | null
    _avg: AnnouncementsAvgAggregateOutputType | null
    _sum: AnnouncementsSumAggregateOutputType | null
    _min: AnnouncementsMinAggregateOutputType | null
    _max: AnnouncementsMaxAggregateOutputType | null
  }

  type GetAnnouncementsGroupByPayload<T extends announcementsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnnouncementsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnnouncementsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnnouncementsGroupByOutputType[P]>
            : GetScalarType<T[P], AnnouncementsGroupByOutputType[P]>
        }
      >
    >


  export type announcementsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    message?: boolean
    poster_filename?: boolean
    created_by?: boolean
    created_at?: boolean
    expiry_date?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["announcements"]>

  export type announcementsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    message?: boolean
    poster_filename?: boolean
    created_by?: boolean
    created_at?: boolean
    expiry_date?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["announcements"]>

  export type announcementsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    message?: boolean
    poster_filename?: boolean
    created_by?: boolean
    created_at?: boolean
    expiry_date?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["announcements"]>

  export type announcementsSelectScalar = {
    id?: boolean
    title?: boolean
    message?: boolean
    poster_filename?: boolean
    created_by?: boolean
    created_at?: boolean
    expiry_date?: boolean
  }

  export type announcementsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "message" | "poster_filename" | "created_by" | "created_at" | "expiry_date", ExtArgs["result"]["announcements"]>
  export type announcementsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
  }
  export type announcementsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
  }
  export type announcementsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
  }

  export type $announcementsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "announcements"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      message: string
      poster_filename: string | null
      created_by: number
      created_at: Date | null
      expiry_date: Date
    }, ExtArgs["result"]["announcements"]>
    composites: {}
  }

  type announcementsGetPayload<S extends boolean | null | undefined | announcementsDefaultArgs> = $Result.GetResult<Prisma.$announcementsPayload, S>

  type announcementsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<announcementsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnnouncementsCountAggregateInputType | true
    }

  export interface announcementsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['announcements'], meta: { name: 'announcements' } }
    /**
     * Find zero or one Announcements that matches the filter.
     * @param {announcementsFindUniqueArgs} args - Arguments to find a Announcements
     * @example
     * // Get one Announcements
     * const announcements = await prisma.announcements.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends announcementsFindUniqueArgs>(args: SelectSubset<T, announcementsFindUniqueArgs<ExtArgs>>): Prisma__announcementsClient<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Announcements that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {announcementsFindUniqueOrThrowArgs} args - Arguments to find a Announcements
     * @example
     * // Get one Announcements
     * const announcements = await prisma.announcements.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends announcementsFindUniqueOrThrowArgs>(args: SelectSubset<T, announcementsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__announcementsClient<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Announcements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {announcementsFindFirstArgs} args - Arguments to find a Announcements
     * @example
     * // Get one Announcements
     * const announcements = await prisma.announcements.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends announcementsFindFirstArgs>(args?: SelectSubset<T, announcementsFindFirstArgs<ExtArgs>>): Prisma__announcementsClient<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Announcements that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {announcementsFindFirstOrThrowArgs} args - Arguments to find a Announcements
     * @example
     * // Get one Announcements
     * const announcements = await prisma.announcements.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends announcementsFindFirstOrThrowArgs>(args?: SelectSubset<T, announcementsFindFirstOrThrowArgs<ExtArgs>>): Prisma__announcementsClient<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Announcements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {announcementsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Announcements
     * const announcements = await prisma.announcements.findMany()
     * 
     * // Get first 10 Announcements
     * const announcements = await prisma.announcements.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const announcementsWithIdOnly = await prisma.announcements.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends announcementsFindManyArgs>(args?: SelectSubset<T, announcementsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Announcements.
     * @param {announcementsCreateArgs} args - Arguments to create a Announcements.
     * @example
     * // Create one Announcements
     * const Announcements = await prisma.announcements.create({
     *   data: {
     *     // ... data to create a Announcements
     *   }
     * })
     * 
     */
    create<T extends announcementsCreateArgs>(args: SelectSubset<T, announcementsCreateArgs<ExtArgs>>): Prisma__announcementsClient<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Announcements.
     * @param {announcementsCreateManyArgs} args - Arguments to create many Announcements.
     * @example
     * // Create many Announcements
     * const announcements = await prisma.announcements.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends announcementsCreateManyArgs>(args?: SelectSubset<T, announcementsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Announcements and returns the data saved in the database.
     * @param {announcementsCreateManyAndReturnArgs} args - Arguments to create many Announcements.
     * @example
     * // Create many Announcements
     * const announcements = await prisma.announcements.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Announcements and only return the `id`
     * const announcementsWithIdOnly = await prisma.announcements.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends announcementsCreateManyAndReturnArgs>(args?: SelectSubset<T, announcementsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Announcements.
     * @param {announcementsDeleteArgs} args - Arguments to delete one Announcements.
     * @example
     * // Delete one Announcements
     * const Announcements = await prisma.announcements.delete({
     *   where: {
     *     // ... filter to delete one Announcements
     *   }
     * })
     * 
     */
    delete<T extends announcementsDeleteArgs>(args: SelectSubset<T, announcementsDeleteArgs<ExtArgs>>): Prisma__announcementsClient<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Announcements.
     * @param {announcementsUpdateArgs} args - Arguments to update one Announcements.
     * @example
     * // Update one Announcements
     * const announcements = await prisma.announcements.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends announcementsUpdateArgs>(args: SelectSubset<T, announcementsUpdateArgs<ExtArgs>>): Prisma__announcementsClient<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Announcements.
     * @param {announcementsDeleteManyArgs} args - Arguments to filter Announcements to delete.
     * @example
     * // Delete a few Announcements
     * const { count } = await prisma.announcements.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends announcementsDeleteManyArgs>(args?: SelectSubset<T, announcementsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Announcements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {announcementsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Announcements
     * const announcements = await prisma.announcements.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends announcementsUpdateManyArgs>(args: SelectSubset<T, announcementsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Announcements and returns the data updated in the database.
     * @param {announcementsUpdateManyAndReturnArgs} args - Arguments to update many Announcements.
     * @example
     * // Update many Announcements
     * const announcements = await prisma.announcements.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Announcements and only return the `id`
     * const announcementsWithIdOnly = await prisma.announcements.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends announcementsUpdateManyAndReturnArgs>(args: SelectSubset<T, announcementsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Announcements.
     * @param {announcementsUpsertArgs} args - Arguments to update or create a Announcements.
     * @example
     * // Update or create a Announcements
     * const announcements = await prisma.announcements.upsert({
     *   create: {
     *     // ... data to create a Announcements
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Announcements we want to update
     *   }
     * })
     */
    upsert<T extends announcementsUpsertArgs>(args: SelectSubset<T, announcementsUpsertArgs<ExtArgs>>): Prisma__announcementsClient<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Announcements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {announcementsCountArgs} args - Arguments to filter Announcements to count.
     * @example
     * // Count the number of Announcements
     * const count = await prisma.announcements.count({
     *   where: {
     *     // ... the filter for the Announcements we want to count
     *   }
     * })
    **/
    count<T extends announcementsCountArgs>(
      args?: Subset<T, announcementsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnnouncementsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Announcements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnnouncementsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AnnouncementsAggregateArgs>(args: Subset<T, AnnouncementsAggregateArgs>): Prisma.PrismaPromise<GetAnnouncementsAggregateType<T>>

    /**
     * Group by Announcements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {announcementsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends announcementsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: announcementsGroupByArgs['orderBy'] }
        : { orderBy?: announcementsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, announcementsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnnouncementsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the announcements model
   */
  readonly fields: announcementsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for announcements.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__announcementsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the announcements model
   */
  interface announcementsFieldRefs {
    readonly id: FieldRef<"announcements", 'Int'>
    readonly title: FieldRef<"announcements", 'String'>
    readonly message: FieldRef<"announcements", 'String'>
    readonly poster_filename: FieldRef<"announcements", 'String'>
    readonly created_by: FieldRef<"announcements", 'Int'>
    readonly created_at: FieldRef<"announcements", 'DateTime'>
    readonly expiry_date: FieldRef<"announcements", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * announcements findUnique
   */
  export type announcementsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
    /**
     * Filter, which announcements to fetch.
     */
    where: announcementsWhereUniqueInput
  }

  /**
   * announcements findUniqueOrThrow
   */
  export type announcementsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
    /**
     * Filter, which announcements to fetch.
     */
    where: announcementsWhereUniqueInput
  }

  /**
   * announcements findFirst
   */
  export type announcementsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
    /**
     * Filter, which announcements to fetch.
     */
    where?: announcementsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of announcements to fetch.
     */
    orderBy?: announcementsOrderByWithRelationInput | announcementsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for announcements.
     */
    cursor?: announcementsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` announcements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` announcements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of announcements.
     */
    distinct?: AnnouncementsScalarFieldEnum | AnnouncementsScalarFieldEnum[]
  }

  /**
   * announcements findFirstOrThrow
   */
  export type announcementsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
    /**
     * Filter, which announcements to fetch.
     */
    where?: announcementsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of announcements to fetch.
     */
    orderBy?: announcementsOrderByWithRelationInput | announcementsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for announcements.
     */
    cursor?: announcementsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` announcements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` announcements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of announcements.
     */
    distinct?: AnnouncementsScalarFieldEnum | AnnouncementsScalarFieldEnum[]
  }

  /**
   * announcements findMany
   */
  export type announcementsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
    /**
     * Filter, which announcements to fetch.
     */
    where?: announcementsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of announcements to fetch.
     */
    orderBy?: announcementsOrderByWithRelationInput | announcementsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing announcements.
     */
    cursor?: announcementsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` announcements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` announcements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of announcements.
     */
    distinct?: AnnouncementsScalarFieldEnum | AnnouncementsScalarFieldEnum[]
  }

  /**
   * announcements create
   */
  export type announcementsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
    /**
     * The data needed to create a announcements.
     */
    data: XOR<announcementsCreateInput, announcementsUncheckedCreateInput>
  }

  /**
   * announcements createMany
   */
  export type announcementsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many announcements.
     */
    data: announcementsCreateManyInput | announcementsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * announcements createManyAndReturn
   */
  export type announcementsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * The data used to create many announcements.
     */
    data: announcementsCreateManyInput | announcementsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * announcements update
   */
  export type announcementsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
    /**
     * The data needed to update a announcements.
     */
    data: XOR<announcementsUpdateInput, announcementsUncheckedUpdateInput>
    /**
     * Choose, which announcements to update.
     */
    where: announcementsWhereUniqueInput
  }

  /**
   * announcements updateMany
   */
  export type announcementsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update announcements.
     */
    data: XOR<announcementsUpdateManyMutationInput, announcementsUncheckedUpdateManyInput>
    /**
     * Filter which announcements to update
     */
    where?: announcementsWhereInput
    /**
     * Limit how many announcements to update.
     */
    limit?: number
  }

  /**
   * announcements updateManyAndReturn
   */
  export type announcementsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * The data used to update announcements.
     */
    data: XOR<announcementsUpdateManyMutationInput, announcementsUncheckedUpdateManyInput>
    /**
     * Filter which announcements to update
     */
    where?: announcementsWhereInput
    /**
     * Limit how many announcements to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * announcements upsert
   */
  export type announcementsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
    /**
     * The filter to search for the announcements to update in case it exists.
     */
    where: announcementsWhereUniqueInput
    /**
     * In case the announcements found by the `where` argument doesn't exist, create a new announcements with this data.
     */
    create: XOR<announcementsCreateInput, announcementsUncheckedCreateInput>
    /**
     * In case the announcements was found with the provided `where` argument, update it with this data.
     */
    update: XOR<announcementsUpdateInput, announcementsUncheckedUpdateInput>
  }

  /**
   * announcements delete
   */
  export type announcementsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
    /**
     * Filter which announcements to delete.
     */
    where: announcementsWhereUniqueInput
  }

  /**
   * announcements deleteMany
   */
  export type announcementsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which announcements to delete
     */
    where?: announcementsWhereInput
    /**
     * Limit how many announcements to delete.
     */
    limit?: number
  }

  /**
   * announcements without action
   */
  export type announcementsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
  }


  /**
   * Model assets
   */

  export type AggregateAssets = {
    _count: AssetsCountAggregateOutputType | null
    _avg: AssetsAvgAggregateOutputType | null
    _sum: AssetsSumAggregateOutputType | null
    _min: AssetsMinAggregateOutputType | null
    _max: AssetsMaxAggregateOutputType | null
  }

  export type AssetsAvgAggregateOutputType = {
    id: number | null
    lab_id: number | null
    created_by: number | null
  }

  export type AssetsSumAggregateOutputType = {
    id: number | null
    lab_id: number | null
    created_by: number | null
  }

  export type AssetsMinAggregateOutputType = {
    id: number | null
    asset_name: string | null
    category: string | null
    serial_number: string | null
    status: string | null
    lab_id: number | null
    created_by: number | null
    fault_description: string | null
  }

  export type AssetsMaxAggregateOutputType = {
    id: number | null
    asset_name: string | null
    category: string | null
    serial_number: string | null
    status: string | null
    lab_id: number | null
    created_by: number | null
    fault_description: string | null
  }

  export type AssetsCountAggregateOutputType = {
    id: number
    asset_name: number
    category: number
    serial_number: number
    status: number
    lab_id: number
    created_by: number
    fault_description: number
    _all: number
  }


  export type AssetsAvgAggregateInputType = {
    id?: true
    lab_id?: true
    created_by?: true
  }

  export type AssetsSumAggregateInputType = {
    id?: true
    lab_id?: true
    created_by?: true
  }

  export type AssetsMinAggregateInputType = {
    id?: true
    asset_name?: true
    category?: true
    serial_number?: true
    status?: true
    lab_id?: true
    created_by?: true
    fault_description?: true
  }

  export type AssetsMaxAggregateInputType = {
    id?: true
    asset_name?: true
    category?: true
    serial_number?: true
    status?: true
    lab_id?: true
    created_by?: true
    fault_description?: true
  }

  export type AssetsCountAggregateInputType = {
    id?: true
    asset_name?: true
    category?: true
    serial_number?: true
    status?: true
    lab_id?: true
    created_by?: true
    fault_description?: true
    _all?: true
  }

  export type AssetsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which assets to aggregate.
     */
    where?: assetsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of assets to fetch.
     */
    orderBy?: assetsOrderByWithRelationInput | assetsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: assetsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` assets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` assets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned assets
    **/
    _count?: true | AssetsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AssetsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AssetsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AssetsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AssetsMaxAggregateInputType
  }

  export type GetAssetsAggregateType<T extends AssetsAggregateArgs> = {
        [P in keyof T & keyof AggregateAssets]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAssets[P]>
      : GetScalarType<T[P], AggregateAssets[P]>
  }




  export type assetsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: assetsWhereInput
    orderBy?: assetsOrderByWithAggregationInput | assetsOrderByWithAggregationInput[]
    by: AssetsScalarFieldEnum[] | AssetsScalarFieldEnum
    having?: assetsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AssetsCountAggregateInputType | true
    _avg?: AssetsAvgAggregateInputType
    _sum?: AssetsSumAggregateInputType
    _min?: AssetsMinAggregateInputType
    _max?: AssetsMaxAggregateInputType
  }

  export type AssetsGroupByOutputType = {
    id: number
    asset_name: string
    category: string
    serial_number: string
    status: string
    lab_id: number
    created_by: number
    fault_description: string | null
    _count: AssetsCountAggregateOutputType | null
    _avg: AssetsAvgAggregateOutputType | null
    _sum: AssetsSumAggregateOutputType | null
    _min: AssetsMinAggregateOutputType | null
    _max: AssetsMaxAggregateOutputType | null
  }

  type GetAssetsGroupByPayload<T extends assetsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AssetsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AssetsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AssetsGroupByOutputType[P]>
            : GetScalarType<T[P], AssetsGroupByOutputType[P]>
        }
      >
    >


  export type assetsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    asset_name?: boolean
    category?: boolean
    serial_number?: boolean
    status?: boolean
    lab_id?: boolean
    created_by?: boolean
    fault_description?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assets"]>

  export type assetsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    asset_name?: boolean
    category?: boolean
    serial_number?: boolean
    status?: boolean
    lab_id?: boolean
    created_by?: boolean
    fault_description?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assets"]>

  export type assetsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    asset_name?: boolean
    category?: boolean
    serial_number?: boolean
    status?: boolean
    lab_id?: boolean
    created_by?: boolean
    fault_description?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["assets"]>

  export type assetsSelectScalar = {
    id?: boolean
    asset_name?: boolean
    category?: boolean
    serial_number?: boolean
    status?: boolean
    lab_id?: boolean
    created_by?: boolean
    fault_description?: boolean
  }

  export type assetsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "asset_name" | "category" | "serial_number" | "status" | "lab_id" | "created_by" | "fault_description", ExtArgs["result"]["assets"]>
  export type assetsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }
  export type assetsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }
  export type assetsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }

  export type $assetsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "assets"
    objects: {
      users: Prisma.$usersPayload<ExtArgs>
      labs: Prisma.$labsPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      asset_name: string
      category: string
      serial_number: string
      status: string
      lab_id: number
      created_by: number
      fault_description: string | null
    }, ExtArgs["result"]["assets"]>
    composites: {}
  }

  type assetsGetPayload<S extends boolean | null | undefined | assetsDefaultArgs> = $Result.GetResult<Prisma.$assetsPayload, S>

  type assetsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<assetsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AssetsCountAggregateInputType | true
    }

  export interface assetsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['assets'], meta: { name: 'assets' } }
    /**
     * Find zero or one Assets that matches the filter.
     * @param {assetsFindUniqueArgs} args - Arguments to find a Assets
     * @example
     * // Get one Assets
     * const assets = await prisma.assets.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends assetsFindUniqueArgs>(args: SelectSubset<T, assetsFindUniqueArgs<ExtArgs>>): Prisma__assetsClient<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Assets that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {assetsFindUniqueOrThrowArgs} args - Arguments to find a Assets
     * @example
     * // Get one Assets
     * const assets = await prisma.assets.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends assetsFindUniqueOrThrowArgs>(args: SelectSubset<T, assetsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__assetsClient<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Assets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {assetsFindFirstArgs} args - Arguments to find a Assets
     * @example
     * // Get one Assets
     * const assets = await prisma.assets.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends assetsFindFirstArgs>(args?: SelectSubset<T, assetsFindFirstArgs<ExtArgs>>): Prisma__assetsClient<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Assets that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {assetsFindFirstOrThrowArgs} args - Arguments to find a Assets
     * @example
     * // Get one Assets
     * const assets = await prisma.assets.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends assetsFindFirstOrThrowArgs>(args?: SelectSubset<T, assetsFindFirstOrThrowArgs<ExtArgs>>): Prisma__assetsClient<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Assets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {assetsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Assets
     * const assets = await prisma.assets.findMany()
     * 
     * // Get first 10 Assets
     * const assets = await prisma.assets.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const assetsWithIdOnly = await prisma.assets.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends assetsFindManyArgs>(args?: SelectSubset<T, assetsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Assets.
     * @param {assetsCreateArgs} args - Arguments to create a Assets.
     * @example
     * // Create one Assets
     * const Assets = await prisma.assets.create({
     *   data: {
     *     // ... data to create a Assets
     *   }
     * })
     * 
     */
    create<T extends assetsCreateArgs>(args: SelectSubset<T, assetsCreateArgs<ExtArgs>>): Prisma__assetsClient<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Assets.
     * @param {assetsCreateManyArgs} args - Arguments to create many Assets.
     * @example
     * // Create many Assets
     * const assets = await prisma.assets.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends assetsCreateManyArgs>(args?: SelectSubset<T, assetsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Assets and returns the data saved in the database.
     * @param {assetsCreateManyAndReturnArgs} args - Arguments to create many Assets.
     * @example
     * // Create many Assets
     * const assets = await prisma.assets.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Assets and only return the `id`
     * const assetsWithIdOnly = await prisma.assets.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends assetsCreateManyAndReturnArgs>(args?: SelectSubset<T, assetsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Assets.
     * @param {assetsDeleteArgs} args - Arguments to delete one Assets.
     * @example
     * // Delete one Assets
     * const Assets = await prisma.assets.delete({
     *   where: {
     *     // ... filter to delete one Assets
     *   }
     * })
     * 
     */
    delete<T extends assetsDeleteArgs>(args: SelectSubset<T, assetsDeleteArgs<ExtArgs>>): Prisma__assetsClient<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Assets.
     * @param {assetsUpdateArgs} args - Arguments to update one Assets.
     * @example
     * // Update one Assets
     * const assets = await prisma.assets.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends assetsUpdateArgs>(args: SelectSubset<T, assetsUpdateArgs<ExtArgs>>): Prisma__assetsClient<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Assets.
     * @param {assetsDeleteManyArgs} args - Arguments to filter Assets to delete.
     * @example
     * // Delete a few Assets
     * const { count } = await prisma.assets.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends assetsDeleteManyArgs>(args?: SelectSubset<T, assetsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Assets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {assetsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Assets
     * const assets = await prisma.assets.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends assetsUpdateManyArgs>(args: SelectSubset<T, assetsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Assets and returns the data updated in the database.
     * @param {assetsUpdateManyAndReturnArgs} args - Arguments to update many Assets.
     * @example
     * // Update many Assets
     * const assets = await prisma.assets.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Assets and only return the `id`
     * const assetsWithIdOnly = await prisma.assets.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends assetsUpdateManyAndReturnArgs>(args: SelectSubset<T, assetsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Assets.
     * @param {assetsUpsertArgs} args - Arguments to update or create a Assets.
     * @example
     * // Update or create a Assets
     * const assets = await prisma.assets.upsert({
     *   create: {
     *     // ... data to create a Assets
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Assets we want to update
     *   }
     * })
     */
    upsert<T extends assetsUpsertArgs>(args: SelectSubset<T, assetsUpsertArgs<ExtArgs>>): Prisma__assetsClient<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Assets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {assetsCountArgs} args - Arguments to filter Assets to count.
     * @example
     * // Count the number of Assets
     * const count = await prisma.assets.count({
     *   where: {
     *     // ... the filter for the Assets we want to count
     *   }
     * })
    **/
    count<T extends assetsCountArgs>(
      args?: Subset<T, assetsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AssetsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Assets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssetsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AssetsAggregateArgs>(args: Subset<T, AssetsAggregateArgs>): Prisma.PrismaPromise<GetAssetsAggregateType<T>>

    /**
     * Group by Assets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {assetsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends assetsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: assetsGroupByArgs['orderBy'] }
        : { orderBy?: assetsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, assetsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssetsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the assets model
   */
  readonly fields: assetsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for assets.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__assetsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    labs<T extends labsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, labsDefaultArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the assets model
   */
  interface assetsFieldRefs {
    readonly id: FieldRef<"assets", 'Int'>
    readonly asset_name: FieldRef<"assets", 'String'>
    readonly category: FieldRef<"assets", 'String'>
    readonly serial_number: FieldRef<"assets", 'String'>
    readonly status: FieldRef<"assets", 'String'>
    readonly lab_id: FieldRef<"assets", 'Int'>
    readonly created_by: FieldRef<"assets", 'Int'>
    readonly fault_description: FieldRef<"assets", 'String'>
  }
    

  // Custom InputTypes
  /**
   * assets findUnique
   */
  export type assetsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    /**
     * Filter, which assets to fetch.
     */
    where: assetsWhereUniqueInput
  }

  /**
   * assets findUniqueOrThrow
   */
  export type assetsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    /**
     * Filter, which assets to fetch.
     */
    where: assetsWhereUniqueInput
  }

  /**
   * assets findFirst
   */
  export type assetsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    /**
     * Filter, which assets to fetch.
     */
    where?: assetsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of assets to fetch.
     */
    orderBy?: assetsOrderByWithRelationInput | assetsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for assets.
     */
    cursor?: assetsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` assets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` assets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of assets.
     */
    distinct?: AssetsScalarFieldEnum | AssetsScalarFieldEnum[]
  }

  /**
   * assets findFirstOrThrow
   */
  export type assetsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    /**
     * Filter, which assets to fetch.
     */
    where?: assetsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of assets to fetch.
     */
    orderBy?: assetsOrderByWithRelationInput | assetsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for assets.
     */
    cursor?: assetsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` assets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` assets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of assets.
     */
    distinct?: AssetsScalarFieldEnum | AssetsScalarFieldEnum[]
  }

  /**
   * assets findMany
   */
  export type assetsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    /**
     * Filter, which assets to fetch.
     */
    where?: assetsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of assets to fetch.
     */
    orderBy?: assetsOrderByWithRelationInput | assetsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing assets.
     */
    cursor?: assetsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` assets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` assets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of assets.
     */
    distinct?: AssetsScalarFieldEnum | AssetsScalarFieldEnum[]
  }

  /**
   * assets create
   */
  export type assetsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    /**
     * The data needed to create a assets.
     */
    data: XOR<assetsCreateInput, assetsUncheckedCreateInput>
  }

  /**
   * assets createMany
   */
  export type assetsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many assets.
     */
    data: assetsCreateManyInput | assetsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * assets createManyAndReturn
   */
  export type assetsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * The data used to create many assets.
     */
    data: assetsCreateManyInput | assetsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * assets update
   */
  export type assetsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    /**
     * The data needed to update a assets.
     */
    data: XOR<assetsUpdateInput, assetsUncheckedUpdateInput>
    /**
     * Choose, which assets to update.
     */
    where: assetsWhereUniqueInput
  }

  /**
   * assets updateMany
   */
  export type assetsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update assets.
     */
    data: XOR<assetsUpdateManyMutationInput, assetsUncheckedUpdateManyInput>
    /**
     * Filter which assets to update
     */
    where?: assetsWhereInput
    /**
     * Limit how many assets to update.
     */
    limit?: number
  }

  /**
   * assets updateManyAndReturn
   */
  export type assetsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * The data used to update assets.
     */
    data: XOR<assetsUpdateManyMutationInput, assetsUncheckedUpdateManyInput>
    /**
     * Filter which assets to update
     */
    where?: assetsWhereInput
    /**
     * Limit how many assets to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * assets upsert
   */
  export type assetsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    /**
     * The filter to search for the assets to update in case it exists.
     */
    where: assetsWhereUniqueInput
    /**
     * In case the assets found by the `where` argument doesn't exist, create a new assets with this data.
     */
    create: XOR<assetsCreateInput, assetsUncheckedCreateInput>
    /**
     * In case the assets was found with the provided `where` argument, update it with this data.
     */
    update: XOR<assetsUpdateInput, assetsUncheckedUpdateInput>
  }

  /**
   * assets delete
   */
  export type assetsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    /**
     * Filter which assets to delete.
     */
    where: assetsWhereUniqueInput
  }

  /**
   * assets deleteMany
   */
  export type assetsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which assets to delete
     */
    where?: assetsWhereInput
    /**
     * Limit how many assets to delete.
     */
    limit?: number
  }

  /**
   * assets without action
   */
  export type assetsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
  }


  /**
   * Model attendance_audits
   */

  export type AggregateAttendance_audits = {
    _count: Attendance_auditsCountAggregateOutputType | null
    _avg: Attendance_auditsAvgAggregateOutputType | null
    _sum: Attendance_auditsSumAggregateOutputType | null
    _min: Attendance_auditsMinAggregateOutputType | null
    _max: Attendance_auditsMaxAggregateOutputType | null
  }

  export type Attendance_auditsAvgAggregateOutputType = {
    id: number | null
    attendance_id: number | null
    changed_by: number | null
  }

  export type Attendance_auditsSumAggregateOutputType = {
    id: number | null
    attendance_id: number | null
    changed_by: number | null
  }

  export type Attendance_auditsMinAggregateOutputType = {
    id: number | null
    attendance_id: number | null
    changed_by: number | null
    timestamp: Date | null
  }

  export type Attendance_auditsMaxAggregateOutputType = {
    id: number | null
    attendance_id: number | null
    changed_by: number | null
    timestamp: Date | null
  }

  export type Attendance_auditsCountAggregateOutputType = {
    id: number
    attendance_id: number
    changed_by: number
    old_values: number
    new_values: number
    timestamp: number
    _all: number
  }


  export type Attendance_auditsAvgAggregateInputType = {
    id?: true
    attendance_id?: true
    changed_by?: true
  }

  export type Attendance_auditsSumAggregateInputType = {
    id?: true
    attendance_id?: true
    changed_by?: true
  }

  export type Attendance_auditsMinAggregateInputType = {
    id?: true
    attendance_id?: true
    changed_by?: true
    timestamp?: true
  }

  export type Attendance_auditsMaxAggregateInputType = {
    id?: true
    attendance_id?: true
    changed_by?: true
    timestamp?: true
  }

  export type Attendance_auditsCountAggregateInputType = {
    id?: true
    attendance_id?: true
    changed_by?: true
    old_values?: true
    new_values?: true
    timestamp?: true
    _all?: true
  }

  export type Attendance_auditsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which attendance_audits to aggregate.
     */
    where?: attendance_auditsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of attendance_audits to fetch.
     */
    orderBy?: attendance_auditsOrderByWithRelationInput | attendance_auditsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: attendance_auditsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` attendance_audits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` attendance_audits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned attendance_audits
    **/
    _count?: true | Attendance_auditsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Attendance_auditsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Attendance_auditsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Attendance_auditsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Attendance_auditsMaxAggregateInputType
  }

  export type GetAttendance_auditsAggregateType<T extends Attendance_auditsAggregateArgs> = {
        [P in keyof T & keyof AggregateAttendance_audits]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAttendance_audits[P]>
      : GetScalarType<T[P], AggregateAttendance_audits[P]>
  }




  export type attendance_auditsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: attendance_auditsWhereInput
    orderBy?: attendance_auditsOrderByWithAggregationInput | attendance_auditsOrderByWithAggregationInput[]
    by: Attendance_auditsScalarFieldEnum[] | Attendance_auditsScalarFieldEnum
    having?: attendance_auditsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Attendance_auditsCountAggregateInputType | true
    _avg?: Attendance_auditsAvgAggregateInputType
    _sum?: Attendance_auditsSumAggregateInputType
    _min?: Attendance_auditsMinAggregateInputType
    _max?: Attendance_auditsMaxAggregateInputType
  }

  export type Attendance_auditsGroupByOutputType = {
    id: number
    attendance_id: number
    changed_by: number
    old_values: JsonValue | null
    new_values: JsonValue | null
    timestamp: Date | null
    _count: Attendance_auditsCountAggregateOutputType | null
    _avg: Attendance_auditsAvgAggregateOutputType | null
    _sum: Attendance_auditsSumAggregateOutputType | null
    _min: Attendance_auditsMinAggregateOutputType | null
    _max: Attendance_auditsMaxAggregateOutputType | null
  }

  type GetAttendance_auditsGroupByPayload<T extends attendance_auditsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Attendance_auditsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Attendance_auditsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Attendance_auditsGroupByOutputType[P]>
            : GetScalarType<T[P], Attendance_auditsGroupByOutputType[P]>
        }
      >
    >


  export type attendance_auditsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    attendance_id?: boolean
    changed_by?: boolean
    old_values?: boolean
    new_values?: boolean
    timestamp?: boolean
    attendance_logs?: boolean | attendance_logsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["attendance_audits"]>

  export type attendance_auditsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    attendance_id?: boolean
    changed_by?: boolean
    old_values?: boolean
    new_values?: boolean
    timestamp?: boolean
    attendance_logs?: boolean | attendance_logsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["attendance_audits"]>

  export type attendance_auditsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    attendance_id?: boolean
    changed_by?: boolean
    old_values?: boolean
    new_values?: boolean
    timestamp?: boolean
    attendance_logs?: boolean | attendance_logsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["attendance_audits"]>

  export type attendance_auditsSelectScalar = {
    id?: boolean
    attendance_id?: boolean
    changed_by?: boolean
    old_values?: boolean
    new_values?: boolean
    timestamp?: boolean
  }

  export type attendance_auditsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "attendance_id" | "changed_by" | "old_values" | "new_values" | "timestamp", ExtArgs["result"]["attendance_audits"]>
  export type attendance_auditsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    attendance_logs?: boolean | attendance_logsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }
  export type attendance_auditsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    attendance_logs?: boolean | attendance_logsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }
  export type attendance_auditsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    attendance_logs?: boolean | attendance_logsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }

  export type $attendance_auditsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "attendance_audits"
    objects: {
      attendance_logs: Prisma.$attendance_logsPayload<ExtArgs>
      users: Prisma.$usersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      attendance_id: number
      changed_by: number
      old_values: Prisma.JsonValue | null
      new_values: Prisma.JsonValue | null
      timestamp: Date | null
    }, ExtArgs["result"]["attendance_audits"]>
    composites: {}
  }

  type attendance_auditsGetPayload<S extends boolean | null | undefined | attendance_auditsDefaultArgs> = $Result.GetResult<Prisma.$attendance_auditsPayload, S>

  type attendance_auditsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<attendance_auditsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Attendance_auditsCountAggregateInputType | true
    }

  export interface attendance_auditsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['attendance_audits'], meta: { name: 'attendance_audits' } }
    /**
     * Find zero or one Attendance_audits that matches the filter.
     * @param {attendance_auditsFindUniqueArgs} args - Arguments to find a Attendance_audits
     * @example
     * // Get one Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends attendance_auditsFindUniqueArgs>(args: SelectSubset<T, attendance_auditsFindUniqueArgs<ExtArgs>>): Prisma__attendance_auditsClient<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Attendance_audits that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {attendance_auditsFindUniqueOrThrowArgs} args - Arguments to find a Attendance_audits
     * @example
     * // Get one Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends attendance_auditsFindUniqueOrThrowArgs>(args: SelectSubset<T, attendance_auditsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__attendance_auditsClient<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Attendance_audits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_auditsFindFirstArgs} args - Arguments to find a Attendance_audits
     * @example
     * // Get one Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends attendance_auditsFindFirstArgs>(args?: SelectSubset<T, attendance_auditsFindFirstArgs<ExtArgs>>): Prisma__attendance_auditsClient<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Attendance_audits that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_auditsFindFirstOrThrowArgs} args - Arguments to find a Attendance_audits
     * @example
     * // Get one Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends attendance_auditsFindFirstOrThrowArgs>(args?: SelectSubset<T, attendance_auditsFindFirstOrThrowArgs<ExtArgs>>): Prisma__attendance_auditsClient<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Attendance_audits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_auditsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.findMany()
     * 
     * // Get first 10 Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const attendance_auditsWithIdOnly = await prisma.attendance_audits.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends attendance_auditsFindManyArgs>(args?: SelectSubset<T, attendance_auditsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Attendance_audits.
     * @param {attendance_auditsCreateArgs} args - Arguments to create a Attendance_audits.
     * @example
     * // Create one Attendance_audits
     * const Attendance_audits = await prisma.attendance_audits.create({
     *   data: {
     *     // ... data to create a Attendance_audits
     *   }
     * })
     * 
     */
    create<T extends attendance_auditsCreateArgs>(args: SelectSubset<T, attendance_auditsCreateArgs<ExtArgs>>): Prisma__attendance_auditsClient<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Attendance_audits.
     * @param {attendance_auditsCreateManyArgs} args - Arguments to create many Attendance_audits.
     * @example
     * // Create many Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends attendance_auditsCreateManyArgs>(args?: SelectSubset<T, attendance_auditsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Attendance_audits and returns the data saved in the database.
     * @param {attendance_auditsCreateManyAndReturnArgs} args - Arguments to create many Attendance_audits.
     * @example
     * // Create many Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Attendance_audits and only return the `id`
     * const attendance_auditsWithIdOnly = await prisma.attendance_audits.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends attendance_auditsCreateManyAndReturnArgs>(args?: SelectSubset<T, attendance_auditsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Attendance_audits.
     * @param {attendance_auditsDeleteArgs} args - Arguments to delete one Attendance_audits.
     * @example
     * // Delete one Attendance_audits
     * const Attendance_audits = await prisma.attendance_audits.delete({
     *   where: {
     *     // ... filter to delete one Attendance_audits
     *   }
     * })
     * 
     */
    delete<T extends attendance_auditsDeleteArgs>(args: SelectSubset<T, attendance_auditsDeleteArgs<ExtArgs>>): Prisma__attendance_auditsClient<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Attendance_audits.
     * @param {attendance_auditsUpdateArgs} args - Arguments to update one Attendance_audits.
     * @example
     * // Update one Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends attendance_auditsUpdateArgs>(args: SelectSubset<T, attendance_auditsUpdateArgs<ExtArgs>>): Prisma__attendance_auditsClient<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Attendance_audits.
     * @param {attendance_auditsDeleteManyArgs} args - Arguments to filter Attendance_audits to delete.
     * @example
     * // Delete a few Attendance_audits
     * const { count } = await prisma.attendance_audits.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends attendance_auditsDeleteManyArgs>(args?: SelectSubset<T, attendance_auditsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Attendance_audits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_auditsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends attendance_auditsUpdateManyArgs>(args: SelectSubset<T, attendance_auditsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Attendance_audits and returns the data updated in the database.
     * @param {attendance_auditsUpdateManyAndReturnArgs} args - Arguments to update many Attendance_audits.
     * @example
     * // Update many Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Attendance_audits and only return the `id`
     * const attendance_auditsWithIdOnly = await prisma.attendance_audits.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends attendance_auditsUpdateManyAndReturnArgs>(args: SelectSubset<T, attendance_auditsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Attendance_audits.
     * @param {attendance_auditsUpsertArgs} args - Arguments to update or create a Attendance_audits.
     * @example
     * // Update or create a Attendance_audits
     * const attendance_audits = await prisma.attendance_audits.upsert({
     *   create: {
     *     // ... data to create a Attendance_audits
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Attendance_audits we want to update
     *   }
     * })
     */
    upsert<T extends attendance_auditsUpsertArgs>(args: SelectSubset<T, attendance_auditsUpsertArgs<ExtArgs>>): Prisma__attendance_auditsClient<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Attendance_audits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_auditsCountArgs} args - Arguments to filter Attendance_audits to count.
     * @example
     * // Count the number of Attendance_audits
     * const count = await prisma.attendance_audits.count({
     *   where: {
     *     // ... the filter for the Attendance_audits we want to count
     *   }
     * })
    **/
    count<T extends attendance_auditsCountArgs>(
      args?: Subset<T, attendance_auditsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Attendance_auditsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Attendance_audits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Attendance_auditsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Attendance_auditsAggregateArgs>(args: Subset<T, Attendance_auditsAggregateArgs>): Prisma.PrismaPromise<GetAttendance_auditsAggregateType<T>>

    /**
     * Group by Attendance_audits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_auditsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends attendance_auditsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: attendance_auditsGroupByArgs['orderBy'] }
        : { orderBy?: attendance_auditsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, attendance_auditsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttendance_auditsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the attendance_audits model
   */
  readonly fields: attendance_auditsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for attendance_audits.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__attendance_auditsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    attendance_logs<T extends attendance_logsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, attendance_logsDefaultArgs<ExtArgs>>): Prisma__attendance_logsClient<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the attendance_audits model
   */
  interface attendance_auditsFieldRefs {
    readonly id: FieldRef<"attendance_audits", 'Int'>
    readonly attendance_id: FieldRef<"attendance_audits", 'Int'>
    readonly changed_by: FieldRef<"attendance_audits", 'Int'>
    readonly old_values: FieldRef<"attendance_audits", 'Json'>
    readonly new_values: FieldRef<"attendance_audits", 'Json'>
    readonly timestamp: FieldRef<"attendance_audits", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * attendance_audits findUnique
   */
  export type attendance_auditsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    /**
     * Filter, which attendance_audits to fetch.
     */
    where: attendance_auditsWhereUniqueInput
  }

  /**
   * attendance_audits findUniqueOrThrow
   */
  export type attendance_auditsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    /**
     * Filter, which attendance_audits to fetch.
     */
    where: attendance_auditsWhereUniqueInput
  }

  /**
   * attendance_audits findFirst
   */
  export type attendance_auditsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    /**
     * Filter, which attendance_audits to fetch.
     */
    where?: attendance_auditsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of attendance_audits to fetch.
     */
    orderBy?: attendance_auditsOrderByWithRelationInput | attendance_auditsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for attendance_audits.
     */
    cursor?: attendance_auditsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` attendance_audits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` attendance_audits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of attendance_audits.
     */
    distinct?: Attendance_auditsScalarFieldEnum | Attendance_auditsScalarFieldEnum[]
  }

  /**
   * attendance_audits findFirstOrThrow
   */
  export type attendance_auditsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    /**
     * Filter, which attendance_audits to fetch.
     */
    where?: attendance_auditsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of attendance_audits to fetch.
     */
    orderBy?: attendance_auditsOrderByWithRelationInput | attendance_auditsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for attendance_audits.
     */
    cursor?: attendance_auditsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` attendance_audits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` attendance_audits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of attendance_audits.
     */
    distinct?: Attendance_auditsScalarFieldEnum | Attendance_auditsScalarFieldEnum[]
  }

  /**
   * attendance_audits findMany
   */
  export type attendance_auditsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    /**
     * Filter, which attendance_audits to fetch.
     */
    where?: attendance_auditsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of attendance_audits to fetch.
     */
    orderBy?: attendance_auditsOrderByWithRelationInput | attendance_auditsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing attendance_audits.
     */
    cursor?: attendance_auditsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` attendance_audits from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` attendance_audits.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of attendance_audits.
     */
    distinct?: Attendance_auditsScalarFieldEnum | Attendance_auditsScalarFieldEnum[]
  }

  /**
   * attendance_audits create
   */
  export type attendance_auditsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    /**
     * The data needed to create a attendance_audits.
     */
    data: XOR<attendance_auditsCreateInput, attendance_auditsUncheckedCreateInput>
  }

  /**
   * attendance_audits createMany
   */
  export type attendance_auditsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many attendance_audits.
     */
    data: attendance_auditsCreateManyInput | attendance_auditsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * attendance_audits createManyAndReturn
   */
  export type attendance_auditsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * The data used to create many attendance_audits.
     */
    data: attendance_auditsCreateManyInput | attendance_auditsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * attendance_audits update
   */
  export type attendance_auditsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    /**
     * The data needed to update a attendance_audits.
     */
    data: XOR<attendance_auditsUpdateInput, attendance_auditsUncheckedUpdateInput>
    /**
     * Choose, which attendance_audits to update.
     */
    where: attendance_auditsWhereUniqueInput
  }

  /**
   * attendance_audits updateMany
   */
  export type attendance_auditsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update attendance_audits.
     */
    data: XOR<attendance_auditsUpdateManyMutationInput, attendance_auditsUncheckedUpdateManyInput>
    /**
     * Filter which attendance_audits to update
     */
    where?: attendance_auditsWhereInput
    /**
     * Limit how many attendance_audits to update.
     */
    limit?: number
  }

  /**
   * attendance_audits updateManyAndReturn
   */
  export type attendance_auditsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * The data used to update attendance_audits.
     */
    data: XOR<attendance_auditsUpdateManyMutationInput, attendance_auditsUncheckedUpdateManyInput>
    /**
     * Filter which attendance_audits to update
     */
    where?: attendance_auditsWhereInput
    /**
     * Limit how many attendance_audits to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * attendance_audits upsert
   */
  export type attendance_auditsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    /**
     * The filter to search for the attendance_audits to update in case it exists.
     */
    where: attendance_auditsWhereUniqueInput
    /**
     * In case the attendance_audits found by the `where` argument doesn't exist, create a new attendance_audits with this data.
     */
    create: XOR<attendance_auditsCreateInput, attendance_auditsUncheckedCreateInput>
    /**
     * In case the attendance_audits was found with the provided `where` argument, update it with this data.
     */
    update: XOR<attendance_auditsUpdateInput, attendance_auditsUncheckedUpdateInput>
  }

  /**
   * attendance_audits delete
   */
  export type attendance_auditsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    /**
     * Filter which attendance_audits to delete.
     */
    where: attendance_auditsWhereUniqueInput
  }

  /**
   * attendance_audits deleteMany
   */
  export type attendance_auditsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which attendance_audits to delete
     */
    where?: attendance_auditsWhereInput
    /**
     * Limit how many attendance_audits to delete.
     */
    limit?: number
  }

  /**
   * attendance_audits without action
   */
  export type attendance_auditsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
  }


  /**
   * Model attendance_logs
   */

  export type AggregateAttendance_logs = {
    _count: Attendance_logsCountAggregateOutputType | null
    _avg: Attendance_logsAvgAggregateOutputType | null
    _sum: Attendance_logsSumAggregateOutputType | null
    _min: Attendance_logsMinAggregateOutputType | null
    _max: Attendance_logsMaxAggregateOutputType | null
  }

  export type Attendance_logsAvgAggregateOutputType = {
    id: number | null
    user_id: number | null
    lab_id: number | null
    login_latitude: number | null
    login_longitude: number | null
    logout_latitude: number | null
    logout_longitude: number | null
  }

  export type Attendance_logsSumAggregateOutputType = {
    id: number | null
    user_id: number | null
    lab_id: number | null
    login_latitude: number | null
    login_longitude: number | null
    logout_latitude: number | null
    logout_longitude: number | null
  }

  export type Attendance_logsMinAggregateOutputType = {
    id: number | null
    user_id: number | null
    lab_id: number | null
    date: Date | null
    clock_in_time: Date | null
    clock_out_time: Date | null
    login_latitude: number | null
    login_longitude: number | null
    logout_latitude: number | null
    logout_longitude: number | null
    early_departure_reason: string | null
    created_at: Date | null
  }

  export type Attendance_logsMaxAggregateOutputType = {
    id: number | null
    user_id: number | null
    lab_id: number | null
    date: Date | null
    clock_in_time: Date | null
    clock_out_time: Date | null
    login_latitude: number | null
    login_longitude: number | null
    logout_latitude: number | null
    logout_longitude: number | null
    early_departure_reason: string | null
    created_at: Date | null
  }

  export type Attendance_logsCountAggregateOutputType = {
    id: number
    user_id: number
    lab_id: number
    date: number
    clock_in_time: number
    clock_out_time: number
    login_latitude: number
    login_longitude: number
    logout_latitude: number
    logout_longitude: number
    early_departure_reason: number
    created_at: number
    _all: number
  }


  export type Attendance_logsAvgAggregateInputType = {
    id?: true
    user_id?: true
    lab_id?: true
    login_latitude?: true
    login_longitude?: true
    logout_latitude?: true
    logout_longitude?: true
  }

  export type Attendance_logsSumAggregateInputType = {
    id?: true
    user_id?: true
    lab_id?: true
    login_latitude?: true
    login_longitude?: true
    logout_latitude?: true
    logout_longitude?: true
  }

  export type Attendance_logsMinAggregateInputType = {
    id?: true
    user_id?: true
    lab_id?: true
    date?: true
    clock_in_time?: true
    clock_out_time?: true
    login_latitude?: true
    login_longitude?: true
    logout_latitude?: true
    logout_longitude?: true
    early_departure_reason?: true
    created_at?: true
  }

  export type Attendance_logsMaxAggregateInputType = {
    id?: true
    user_id?: true
    lab_id?: true
    date?: true
    clock_in_time?: true
    clock_out_time?: true
    login_latitude?: true
    login_longitude?: true
    logout_latitude?: true
    logout_longitude?: true
    early_departure_reason?: true
    created_at?: true
  }

  export type Attendance_logsCountAggregateInputType = {
    id?: true
    user_id?: true
    lab_id?: true
    date?: true
    clock_in_time?: true
    clock_out_time?: true
    login_latitude?: true
    login_longitude?: true
    logout_latitude?: true
    logout_longitude?: true
    early_departure_reason?: true
    created_at?: true
    _all?: true
  }

  export type Attendance_logsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which attendance_logs to aggregate.
     */
    where?: attendance_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of attendance_logs to fetch.
     */
    orderBy?: attendance_logsOrderByWithRelationInput | attendance_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: attendance_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` attendance_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` attendance_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned attendance_logs
    **/
    _count?: true | Attendance_logsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Attendance_logsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Attendance_logsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Attendance_logsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Attendance_logsMaxAggregateInputType
  }

  export type GetAttendance_logsAggregateType<T extends Attendance_logsAggregateArgs> = {
        [P in keyof T & keyof AggregateAttendance_logs]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAttendance_logs[P]>
      : GetScalarType<T[P], AggregateAttendance_logs[P]>
  }




  export type attendance_logsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: attendance_logsWhereInput
    orderBy?: attendance_logsOrderByWithAggregationInput | attendance_logsOrderByWithAggregationInput[]
    by: Attendance_logsScalarFieldEnum[] | Attendance_logsScalarFieldEnum
    having?: attendance_logsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Attendance_logsCountAggregateInputType | true
    _avg?: Attendance_logsAvgAggregateInputType
    _sum?: Attendance_logsSumAggregateInputType
    _min?: Attendance_logsMinAggregateInputType
    _max?: Attendance_logsMaxAggregateInputType
  }

  export type Attendance_logsGroupByOutputType = {
    id: number
    user_id: number
    lab_id: number
    date: Date
    clock_in_time: Date | null
    clock_out_time: Date | null
    login_latitude: number | null
    login_longitude: number | null
    logout_latitude: number | null
    logout_longitude: number | null
    early_departure_reason: string | null
    created_at: Date | null
    _count: Attendance_logsCountAggregateOutputType | null
    _avg: Attendance_logsAvgAggregateOutputType | null
    _sum: Attendance_logsSumAggregateOutputType | null
    _min: Attendance_logsMinAggregateOutputType | null
    _max: Attendance_logsMaxAggregateOutputType | null
  }

  type GetAttendance_logsGroupByPayload<T extends attendance_logsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Attendance_logsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Attendance_logsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Attendance_logsGroupByOutputType[P]>
            : GetScalarType<T[P], Attendance_logsGroupByOutputType[P]>
        }
      >
    >


  export type attendance_logsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    lab_id?: boolean
    date?: boolean
    clock_in_time?: boolean
    clock_out_time?: boolean
    login_latitude?: boolean
    login_longitude?: boolean
    logout_latitude?: boolean
    logout_longitude?: boolean
    early_departure_reason?: boolean
    created_at?: boolean
    attendance_audits?: boolean | attendance_logs$attendance_auditsArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
    _count?: boolean | Attendance_logsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["attendance_logs"]>

  export type attendance_logsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    lab_id?: boolean
    date?: boolean
    clock_in_time?: boolean
    clock_out_time?: boolean
    login_latitude?: boolean
    login_longitude?: boolean
    logout_latitude?: boolean
    logout_longitude?: boolean
    early_departure_reason?: boolean
    created_at?: boolean
    labs?: boolean | labsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["attendance_logs"]>

  export type attendance_logsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    user_id?: boolean
    lab_id?: boolean
    date?: boolean
    clock_in_time?: boolean
    clock_out_time?: boolean
    login_latitude?: boolean
    login_longitude?: boolean
    logout_latitude?: boolean
    logout_longitude?: boolean
    early_departure_reason?: boolean
    created_at?: boolean
    labs?: boolean | labsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["attendance_logs"]>

  export type attendance_logsSelectScalar = {
    id?: boolean
    user_id?: boolean
    lab_id?: boolean
    date?: boolean
    clock_in_time?: boolean
    clock_out_time?: boolean
    login_latitude?: boolean
    login_longitude?: boolean
    logout_latitude?: boolean
    logout_longitude?: boolean
    early_departure_reason?: boolean
    created_at?: boolean
  }

  export type attendance_logsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "user_id" | "lab_id" | "date" | "clock_in_time" | "clock_out_time" | "login_latitude" | "login_longitude" | "logout_latitude" | "logout_longitude" | "early_departure_reason" | "created_at", ExtArgs["result"]["attendance_logs"]>
  export type attendance_logsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    attendance_audits?: boolean | attendance_logs$attendance_auditsArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
    _count?: boolean | Attendance_logsCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type attendance_logsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    labs?: boolean | labsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }
  export type attendance_logsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    labs?: boolean | labsDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }

  export type $attendance_logsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "attendance_logs"
    objects: {
      attendance_audits: Prisma.$attendance_auditsPayload<ExtArgs>[]
      labs: Prisma.$labsPayload<ExtArgs>
      users: Prisma.$usersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      user_id: number
      lab_id: number
      date: Date
      clock_in_time: Date | null
      clock_out_time: Date | null
      login_latitude: number | null
      login_longitude: number | null
      logout_latitude: number | null
      logout_longitude: number | null
      early_departure_reason: string | null
      created_at: Date | null
    }, ExtArgs["result"]["attendance_logs"]>
    composites: {}
  }

  type attendance_logsGetPayload<S extends boolean | null | undefined | attendance_logsDefaultArgs> = $Result.GetResult<Prisma.$attendance_logsPayload, S>

  type attendance_logsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<attendance_logsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Attendance_logsCountAggregateInputType | true
    }

  export interface attendance_logsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['attendance_logs'], meta: { name: 'attendance_logs' } }
    /**
     * Find zero or one Attendance_logs that matches the filter.
     * @param {attendance_logsFindUniqueArgs} args - Arguments to find a Attendance_logs
     * @example
     * // Get one Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends attendance_logsFindUniqueArgs>(args: SelectSubset<T, attendance_logsFindUniqueArgs<ExtArgs>>): Prisma__attendance_logsClient<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Attendance_logs that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {attendance_logsFindUniqueOrThrowArgs} args - Arguments to find a Attendance_logs
     * @example
     * // Get one Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends attendance_logsFindUniqueOrThrowArgs>(args: SelectSubset<T, attendance_logsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__attendance_logsClient<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Attendance_logs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_logsFindFirstArgs} args - Arguments to find a Attendance_logs
     * @example
     * // Get one Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends attendance_logsFindFirstArgs>(args?: SelectSubset<T, attendance_logsFindFirstArgs<ExtArgs>>): Prisma__attendance_logsClient<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Attendance_logs that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_logsFindFirstOrThrowArgs} args - Arguments to find a Attendance_logs
     * @example
     * // Get one Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends attendance_logsFindFirstOrThrowArgs>(args?: SelectSubset<T, attendance_logsFindFirstOrThrowArgs<ExtArgs>>): Prisma__attendance_logsClient<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Attendance_logs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_logsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.findMany()
     * 
     * // Get first 10 Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const attendance_logsWithIdOnly = await prisma.attendance_logs.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends attendance_logsFindManyArgs>(args?: SelectSubset<T, attendance_logsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Attendance_logs.
     * @param {attendance_logsCreateArgs} args - Arguments to create a Attendance_logs.
     * @example
     * // Create one Attendance_logs
     * const Attendance_logs = await prisma.attendance_logs.create({
     *   data: {
     *     // ... data to create a Attendance_logs
     *   }
     * })
     * 
     */
    create<T extends attendance_logsCreateArgs>(args: SelectSubset<T, attendance_logsCreateArgs<ExtArgs>>): Prisma__attendance_logsClient<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Attendance_logs.
     * @param {attendance_logsCreateManyArgs} args - Arguments to create many Attendance_logs.
     * @example
     * // Create many Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends attendance_logsCreateManyArgs>(args?: SelectSubset<T, attendance_logsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Attendance_logs and returns the data saved in the database.
     * @param {attendance_logsCreateManyAndReturnArgs} args - Arguments to create many Attendance_logs.
     * @example
     * // Create many Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Attendance_logs and only return the `id`
     * const attendance_logsWithIdOnly = await prisma.attendance_logs.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends attendance_logsCreateManyAndReturnArgs>(args?: SelectSubset<T, attendance_logsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Attendance_logs.
     * @param {attendance_logsDeleteArgs} args - Arguments to delete one Attendance_logs.
     * @example
     * // Delete one Attendance_logs
     * const Attendance_logs = await prisma.attendance_logs.delete({
     *   where: {
     *     // ... filter to delete one Attendance_logs
     *   }
     * })
     * 
     */
    delete<T extends attendance_logsDeleteArgs>(args: SelectSubset<T, attendance_logsDeleteArgs<ExtArgs>>): Prisma__attendance_logsClient<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Attendance_logs.
     * @param {attendance_logsUpdateArgs} args - Arguments to update one Attendance_logs.
     * @example
     * // Update one Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends attendance_logsUpdateArgs>(args: SelectSubset<T, attendance_logsUpdateArgs<ExtArgs>>): Prisma__attendance_logsClient<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Attendance_logs.
     * @param {attendance_logsDeleteManyArgs} args - Arguments to filter Attendance_logs to delete.
     * @example
     * // Delete a few Attendance_logs
     * const { count } = await prisma.attendance_logs.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends attendance_logsDeleteManyArgs>(args?: SelectSubset<T, attendance_logsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Attendance_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_logsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends attendance_logsUpdateManyArgs>(args: SelectSubset<T, attendance_logsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Attendance_logs and returns the data updated in the database.
     * @param {attendance_logsUpdateManyAndReturnArgs} args - Arguments to update many Attendance_logs.
     * @example
     * // Update many Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Attendance_logs and only return the `id`
     * const attendance_logsWithIdOnly = await prisma.attendance_logs.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends attendance_logsUpdateManyAndReturnArgs>(args: SelectSubset<T, attendance_logsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Attendance_logs.
     * @param {attendance_logsUpsertArgs} args - Arguments to update or create a Attendance_logs.
     * @example
     * // Update or create a Attendance_logs
     * const attendance_logs = await prisma.attendance_logs.upsert({
     *   create: {
     *     // ... data to create a Attendance_logs
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Attendance_logs we want to update
     *   }
     * })
     */
    upsert<T extends attendance_logsUpsertArgs>(args: SelectSubset<T, attendance_logsUpsertArgs<ExtArgs>>): Prisma__attendance_logsClient<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Attendance_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_logsCountArgs} args - Arguments to filter Attendance_logs to count.
     * @example
     * // Count the number of Attendance_logs
     * const count = await prisma.attendance_logs.count({
     *   where: {
     *     // ... the filter for the Attendance_logs we want to count
     *   }
     * })
    **/
    count<T extends attendance_logsCountArgs>(
      args?: Subset<T, attendance_logsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Attendance_logsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Attendance_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Attendance_logsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Attendance_logsAggregateArgs>(args: Subset<T, Attendance_logsAggregateArgs>): Prisma.PrismaPromise<GetAttendance_logsAggregateType<T>>

    /**
     * Group by Attendance_logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {attendance_logsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends attendance_logsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: attendance_logsGroupByArgs['orderBy'] }
        : { orderBy?: attendance_logsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, attendance_logsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttendance_logsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the attendance_logs model
   */
  readonly fields: attendance_logsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for attendance_logs.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__attendance_logsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    attendance_audits<T extends attendance_logs$attendance_auditsArgs<ExtArgs> = {}>(args?: Subset<T, attendance_logs$attendance_auditsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    labs<T extends labsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, labsDefaultArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the attendance_logs model
   */
  interface attendance_logsFieldRefs {
    readonly id: FieldRef<"attendance_logs", 'Int'>
    readonly user_id: FieldRef<"attendance_logs", 'Int'>
    readonly lab_id: FieldRef<"attendance_logs", 'Int'>
    readonly date: FieldRef<"attendance_logs", 'DateTime'>
    readonly clock_in_time: FieldRef<"attendance_logs", 'DateTime'>
    readonly clock_out_time: FieldRef<"attendance_logs", 'DateTime'>
    readonly login_latitude: FieldRef<"attendance_logs", 'Float'>
    readonly login_longitude: FieldRef<"attendance_logs", 'Float'>
    readonly logout_latitude: FieldRef<"attendance_logs", 'Float'>
    readonly logout_longitude: FieldRef<"attendance_logs", 'Float'>
    readonly early_departure_reason: FieldRef<"attendance_logs", 'String'>
    readonly created_at: FieldRef<"attendance_logs", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * attendance_logs findUnique
   */
  export type attendance_logsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    /**
     * Filter, which attendance_logs to fetch.
     */
    where: attendance_logsWhereUniqueInput
  }

  /**
   * attendance_logs findUniqueOrThrow
   */
  export type attendance_logsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    /**
     * Filter, which attendance_logs to fetch.
     */
    where: attendance_logsWhereUniqueInput
  }

  /**
   * attendance_logs findFirst
   */
  export type attendance_logsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    /**
     * Filter, which attendance_logs to fetch.
     */
    where?: attendance_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of attendance_logs to fetch.
     */
    orderBy?: attendance_logsOrderByWithRelationInput | attendance_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for attendance_logs.
     */
    cursor?: attendance_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` attendance_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` attendance_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of attendance_logs.
     */
    distinct?: Attendance_logsScalarFieldEnum | Attendance_logsScalarFieldEnum[]
  }

  /**
   * attendance_logs findFirstOrThrow
   */
  export type attendance_logsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    /**
     * Filter, which attendance_logs to fetch.
     */
    where?: attendance_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of attendance_logs to fetch.
     */
    orderBy?: attendance_logsOrderByWithRelationInput | attendance_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for attendance_logs.
     */
    cursor?: attendance_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` attendance_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` attendance_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of attendance_logs.
     */
    distinct?: Attendance_logsScalarFieldEnum | Attendance_logsScalarFieldEnum[]
  }

  /**
   * attendance_logs findMany
   */
  export type attendance_logsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    /**
     * Filter, which attendance_logs to fetch.
     */
    where?: attendance_logsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of attendance_logs to fetch.
     */
    orderBy?: attendance_logsOrderByWithRelationInput | attendance_logsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing attendance_logs.
     */
    cursor?: attendance_logsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` attendance_logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` attendance_logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of attendance_logs.
     */
    distinct?: Attendance_logsScalarFieldEnum | Attendance_logsScalarFieldEnum[]
  }

  /**
   * attendance_logs create
   */
  export type attendance_logsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    /**
     * The data needed to create a attendance_logs.
     */
    data: XOR<attendance_logsCreateInput, attendance_logsUncheckedCreateInput>
  }

  /**
   * attendance_logs createMany
   */
  export type attendance_logsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many attendance_logs.
     */
    data: attendance_logsCreateManyInput | attendance_logsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * attendance_logs createManyAndReturn
   */
  export type attendance_logsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * The data used to create many attendance_logs.
     */
    data: attendance_logsCreateManyInput | attendance_logsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * attendance_logs update
   */
  export type attendance_logsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    /**
     * The data needed to update a attendance_logs.
     */
    data: XOR<attendance_logsUpdateInput, attendance_logsUncheckedUpdateInput>
    /**
     * Choose, which attendance_logs to update.
     */
    where: attendance_logsWhereUniqueInput
  }

  /**
   * attendance_logs updateMany
   */
  export type attendance_logsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update attendance_logs.
     */
    data: XOR<attendance_logsUpdateManyMutationInput, attendance_logsUncheckedUpdateManyInput>
    /**
     * Filter which attendance_logs to update
     */
    where?: attendance_logsWhereInput
    /**
     * Limit how many attendance_logs to update.
     */
    limit?: number
  }

  /**
   * attendance_logs updateManyAndReturn
   */
  export type attendance_logsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * The data used to update attendance_logs.
     */
    data: XOR<attendance_logsUpdateManyMutationInput, attendance_logsUncheckedUpdateManyInput>
    /**
     * Filter which attendance_logs to update
     */
    where?: attendance_logsWhereInput
    /**
     * Limit how many attendance_logs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * attendance_logs upsert
   */
  export type attendance_logsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    /**
     * The filter to search for the attendance_logs to update in case it exists.
     */
    where: attendance_logsWhereUniqueInput
    /**
     * In case the attendance_logs found by the `where` argument doesn't exist, create a new attendance_logs with this data.
     */
    create: XOR<attendance_logsCreateInput, attendance_logsUncheckedCreateInput>
    /**
     * In case the attendance_logs was found with the provided `where` argument, update it with this data.
     */
    update: XOR<attendance_logsUpdateInput, attendance_logsUncheckedUpdateInput>
  }

  /**
   * attendance_logs delete
   */
  export type attendance_logsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    /**
     * Filter which attendance_logs to delete.
     */
    where: attendance_logsWhereUniqueInput
  }

  /**
   * attendance_logs deleteMany
   */
  export type attendance_logsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which attendance_logs to delete
     */
    where?: attendance_logsWhereInput
    /**
     * Limit how many attendance_logs to delete.
     */
    limit?: number
  }

  /**
   * attendance_logs.attendance_audits
   */
  export type attendance_logs$attendance_auditsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    where?: attendance_auditsWhereInput
    orderBy?: attendance_auditsOrderByWithRelationInput | attendance_auditsOrderByWithRelationInput[]
    cursor?: attendance_auditsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Attendance_auditsScalarFieldEnum | Attendance_auditsScalarFieldEnum[]
  }

  /**
   * attendance_logs without action
   */
  export type attendance_logsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
  }


  /**
   * Model enquiries
   */

  export type AggregateEnquiries = {
    _count: EnquiriesCountAggregateOutputType | null
    _avg: EnquiriesAvgAggregateOutputType | null
    _sum: EnquiriesSumAggregateOutputType | null
    _min: EnquiriesMinAggregateOutputType | null
    _max: EnquiriesMaxAggregateOutputType | null
  }

  export type EnquiriesAvgAggregateOutputType = {
    id: number | null
    lab_id: number | null
    assigned_to: number | null
    assigned_by: number | null
    closed_by: number | null
  }

  export type EnquiriesSumAggregateOutputType = {
    id: number | null
    lab_id: number | null
    assigned_to: number | null
    assigned_by: number | null
    closed_by: number | null
  }

  export type EnquiriesMinAggregateOutputType = {
    id: number | null
    tracking_number: string | null
    student_name: string | null
    student_number: string | null
    category: string | null
    description: string | null
    status: string | null
    resolution_note: string | null
    lab_id: number | null
    assigned_to: number | null
    escalated: boolean | null
    created_at: Date | null
    escalation_reason: string | null
    not_resolved_reason: string | null
    assigned_by: number | null
    closed_by: number | null
    escalated_at: Date | null
    assigned_at: Date | null
    in_progress_at: Date | null
    resolved_at: Date | null
    closed_at: Date | null
  }

  export type EnquiriesMaxAggregateOutputType = {
    id: number | null
    tracking_number: string | null
    student_name: string | null
    student_number: string | null
    category: string | null
    description: string | null
    status: string | null
    resolution_note: string | null
    lab_id: number | null
    assigned_to: number | null
    escalated: boolean | null
    created_at: Date | null
    escalation_reason: string | null
    not_resolved_reason: string | null
    assigned_by: number | null
    closed_by: number | null
    escalated_at: Date | null
    assigned_at: Date | null
    in_progress_at: Date | null
    resolved_at: Date | null
    closed_at: Date | null
  }

  export type EnquiriesCountAggregateOutputType = {
    id: number
    tracking_number: number
    student_name: number
    student_number: number
    category: number
    description: number
    status: number
    resolution_note: number
    lab_id: number
    assigned_to: number
    escalated: number
    created_at: number
    escalation_reason: number
    not_resolved_reason: number
    assigned_by: number
    closed_by: number
    escalated_at: number
    assigned_at: number
    in_progress_at: number
    resolved_at: number
    closed_at: number
    _all: number
  }


  export type EnquiriesAvgAggregateInputType = {
    id?: true
    lab_id?: true
    assigned_to?: true
    assigned_by?: true
    closed_by?: true
  }

  export type EnquiriesSumAggregateInputType = {
    id?: true
    lab_id?: true
    assigned_to?: true
    assigned_by?: true
    closed_by?: true
  }

  export type EnquiriesMinAggregateInputType = {
    id?: true
    tracking_number?: true
    student_name?: true
    student_number?: true
    category?: true
    description?: true
    status?: true
    resolution_note?: true
    lab_id?: true
    assigned_to?: true
    escalated?: true
    created_at?: true
    escalation_reason?: true
    not_resolved_reason?: true
    assigned_by?: true
    closed_by?: true
    escalated_at?: true
    assigned_at?: true
    in_progress_at?: true
    resolved_at?: true
    closed_at?: true
  }

  export type EnquiriesMaxAggregateInputType = {
    id?: true
    tracking_number?: true
    student_name?: true
    student_number?: true
    category?: true
    description?: true
    status?: true
    resolution_note?: true
    lab_id?: true
    assigned_to?: true
    escalated?: true
    created_at?: true
    escalation_reason?: true
    not_resolved_reason?: true
    assigned_by?: true
    closed_by?: true
    escalated_at?: true
    assigned_at?: true
    in_progress_at?: true
    resolved_at?: true
    closed_at?: true
  }

  export type EnquiriesCountAggregateInputType = {
    id?: true
    tracking_number?: true
    student_name?: true
    student_number?: true
    category?: true
    description?: true
    status?: true
    resolution_note?: true
    lab_id?: true
    assigned_to?: true
    escalated?: true
    created_at?: true
    escalation_reason?: true
    not_resolved_reason?: true
    assigned_by?: true
    closed_by?: true
    escalated_at?: true
    assigned_at?: true
    in_progress_at?: true
    resolved_at?: true
    closed_at?: true
    _all?: true
  }

  export type EnquiriesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which enquiries to aggregate.
     */
    where?: enquiriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of enquiries to fetch.
     */
    orderBy?: enquiriesOrderByWithRelationInput | enquiriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: enquiriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` enquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` enquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned enquiries
    **/
    _count?: true | EnquiriesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EnquiriesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EnquiriesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EnquiriesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EnquiriesMaxAggregateInputType
  }

  export type GetEnquiriesAggregateType<T extends EnquiriesAggregateArgs> = {
        [P in keyof T & keyof AggregateEnquiries]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEnquiries[P]>
      : GetScalarType<T[P], AggregateEnquiries[P]>
  }




  export type enquiriesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: enquiriesWhereInput
    orderBy?: enquiriesOrderByWithAggregationInput | enquiriesOrderByWithAggregationInput[]
    by: EnquiriesScalarFieldEnum[] | EnquiriesScalarFieldEnum
    having?: enquiriesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EnquiriesCountAggregateInputType | true
    _avg?: EnquiriesAvgAggregateInputType
    _sum?: EnquiriesSumAggregateInputType
    _min?: EnquiriesMinAggregateInputType
    _max?: EnquiriesMaxAggregateInputType
  }

  export type EnquiriesGroupByOutputType = {
    id: number
    tracking_number: string
    student_name: string
    student_number: string
    category: string
    description: string
    status: string
    resolution_note: string | null
    lab_id: number
    assigned_to: number | null
    escalated: boolean
    created_at: Date | null
    escalation_reason: string | null
    not_resolved_reason: string | null
    assigned_by: number | null
    closed_by: number | null
    escalated_at: Date | null
    assigned_at: Date | null
    in_progress_at: Date | null
    resolved_at: Date | null
    closed_at: Date | null
    _count: EnquiriesCountAggregateOutputType | null
    _avg: EnquiriesAvgAggregateOutputType | null
    _sum: EnquiriesSumAggregateOutputType | null
    _min: EnquiriesMinAggregateOutputType | null
    _max: EnquiriesMaxAggregateOutputType | null
  }

  type GetEnquiriesGroupByPayload<T extends enquiriesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EnquiriesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EnquiriesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EnquiriesGroupByOutputType[P]>
            : GetScalarType<T[P], EnquiriesGroupByOutputType[P]>
        }
      >
    >


  export type enquiriesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tracking_number?: boolean
    student_name?: boolean
    student_number?: boolean
    category?: boolean
    description?: boolean
    status?: boolean
    resolution_note?: boolean
    lab_id?: boolean
    assigned_to?: boolean
    escalated?: boolean
    created_at?: boolean
    escalation_reason?: boolean
    not_resolved_reason?: boolean
    assigned_by?: boolean
    closed_by?: boolean
    escalated_at?: boolean
    assigned_at?: boolean
    in_progress_at?: boolean
    resolved_at?: boolean
    closed_at?: boolean
    users?: boolean | enquiries$usersArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["enquiries"]>

  export type enquiriesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tracking_number?: boolean
    student_name?: boolean
    student_number?: boolean
    category?: boolean
    description?: boolean
    status?: boolean
    resolution_note?: boolean
    lab_id?: boolean
    assigned_to?: boolean
    escalated?: boolean
    created_at?: boolean
    escalation_reason?: boolean
    not_resolved_reason?: boolean
    assigned_by?: boolean
    closed_by?: boolean
    escalated_at?: boolean
    assigned_at?: boolean
    in_progress_at?: boolean
    resolved_at?: boolean
    closed_at?: boolean
    users?: boolean | enquiries$usersArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["enquiries"]>

  export type enquiriesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tracking_number?: boolean
    student_name?: boolean
    student_number?: boolean
    category?: boolean
    description?: boolean
    status?: boolean
    resolution_note?: boolean
    lab_id?: boolean
    assigned_to?: boolean
    escalated?: boolean
    created_at?: boolean
    escalation_reason?: boolean
    not_resolved_reason?: boolean
    assigned_by?: boolean
    closed_by?: boolean
    escalated_at?: boolean
    assigned_at?: boolean
    in_progress_at?: boolean
    resolved_at?: boolean
    closed_at?: boolean
    users?: boolean | enquiries$usersArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["enquiries"]>

  export type enquiriesSelectScalar = {
    id?: boolean
    tracking_number?: boolean
    student_name?: boolean
    student_number?: boolean
    category?: boolean
    description?: boolean
    status?: boolean
    resolution_note?: boolean
    lab_id?: boolean
    assigned_to?: boolean
    escalated?: boolean
    created_at?: boolean
    escalation_reason?: boolean
    not_resolved_reason?: boolean
    assigned_by?: boolean
    closed_by?: boolean
    escalated_at?: boolean
    assigned_at?: boolean
    in_progress_at?: boolean
    resolved_at?: boolean
    closed_at?: boolean
  }

  export type enquiriesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tracking_number" | "student_name" | "student_number" | "category" | "description" | "status" | "resolution_note" | "lab_id" | "assigned_to" | "escalated" | "created_at" | "escalation_reason" | "not_resolved_reason" | "assigned_by" | "closed_by" | "escalated_at" | "assigned_at" | "in_progress_at" | "resolved_at" | "closed_at", ExtArgs["result"]["enquiries"]>
  export type enquiriesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | enquiries$usersArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }
  export type enquiriesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | enquiries$usersArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }
  export type enquiriesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | enquiries$usersArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }

  export type $enquiriesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "enquiries"
    objects: {
      users: Prisma.$usersPayload<ExtArgs> | null
      labs: Prisma.$labsPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      tracking_number: string
      student_name: string
      student_number: string
      category: string
      description: string
      status: string
      resolution_note: string | null
      lab_id: number
      assigned_to: number | null
      escalated: boolean
      created_at: Date | null
      escalation_reason: string | null
      not_resolved_reason: string | null
      assigned_by: number | null
      closed_by: number | null
      escalated_at: Date | null
      assigned_at: Date | null
      in_progress_at: Date | null
      resolved_at: Date | null
      closed_at: Date | null
    }, ExtArgs["result"]["enquiries"]>
    composites: {}
  }

  type enquiriesGetPayload<S extends boolean | null | undefined | enquiriesDefaultArgs> = $Result.GetResult<Prisma.$enquiriesPayload, S>

  type enquiriesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<enquiriesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EnquiriesCountAggregateInputType | true
    }

  export interface enquiriesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['enquiries'], meta: { name: 'enquiries' } }
    /**
     * Find zero or one Enquiries that matches the filter.
     * @param {enquiriesFindUniqueArgs} args - Arguments to find a Enquiries
     * @example
     * // Get one Enquiries
     * const enquiries = await prisma.enquiries.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends enquiriesFindUniqueArgs>(args: SelectSubset<T, enquiriesFindUniqueArgs<ExtArgs>>): Prisma__enquiriesClient<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Enquiries that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {enquiriesFindUniqueOrThrowArgs} args - Arguments to find a Enquiries
     * @example
     * // Get one Enquiries
     * const enquiries = await prisma.enquiries.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends enquiriesFindUniqueOrThrowArgs>(args: SelectSubset<T, enquiriesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__enquiriesClient<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Enquiries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {enquiriesFindFirstArgs} args - Arguments to find a Enquiries
     * @example
     * // Get one Enquiries
     * const enquiries = await prisma.enquiries.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends enquiriesFindFirstArgs>(args?: SelectSubset<T, enquiriesFindFirstArgs<ExtArgs>>): Prisma__enquiriesClient<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Enquiries that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {enquiriesFindFirstOrThrowArgs} args - Arguments to find a Enquiries
     * @example
     * // Get one Enquiries
     * const enquiries = await prisma.enquiries.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends enquiriesFindFirstOrThrowArgs>(args?: SelectSubset<T, enquiriesFindFirstOrThrowArgs<ExtArgs>>): Prisma__enquiriesClient<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Enquiries that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {enquiriesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Enquiries
     * const enquiries = await prisma.enquiries.findMany()
     * 
     * // Get first 10 Enquiries
     * const enquiries = await prisma.enquiries.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const enquiriesWithIdOnly = await prisma.enquiries.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends enquiriesFindManyArgs>(args?: SelectSubset<T, enquiriesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Enquiries.
     * @param {enquiriesCreateArgs} args - Arguments to create a Enquiries.
     * @example
     * // Create one Enquiries
     * const Enquiries = await prisma.enquiries.create({
     *   data: {
     *     // ... data to create a Enquiries
     *   }
     * })
     * 
     */
    create<T extends enquiriesCreateArgs>(args: SelectSubset<T, enquiriesCreateArgs<ExtArgs>>): Prisma__enquiriesClient<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Enquiries.
     * @param {enquiriesCreateManyArgs} args - Arguments to create many Enquiries.
     * @example
     * // Create many Enquiries
     * const enquiries = await prisma.enquiries.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends enquiriesCreateManyArgs>(args?: SelectSubset<T, enquiriesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Enquiries and returns the data saved in the database.
     * @param {enquiriesCreateManyAndReturnArgs} args - Arguments to create many Enquiries.
     * @example
     * // Create many Enquiries
     * const enquiries = await prisma.enquiries.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Enquiries and only return the `id`
     * const enquiriesWithIdOnly = await prisma.enquiries.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends enquiriesCreateManyAndReturnArgs>(args?: SelectSubset<T, enquiriesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Enquiries.
     * @param {enquiriesDeleteArgs} args - Arguments to delete one Enquiries.
     * @example
     * // Delete one Enquiries
     * const Enquiries = await prisma.enquiries.delete({
     *   where: {
     *     // ... filter to delete one Enquiries
     *   }
     * })
     * 
     */
    delete<T extends enquiriesDeleteArgs>(args: SelectSubset<T, enquiriesDeleteArgs<ExtArgs>>): Prisma__enquiriesClient<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Enquiries.
     * @param {enquiriesUpdateArgs} args - Arguments to update one Enquiries.
     * @example
     * // Update one Enquiries
     * const enquiries = await prisma.enquiries.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends enquiriesUpdateArgs>(args: SelectSubset<T, enquiriesUpdateArgs<ExtArgs>>): Prisma__enquiriesClient<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Enquiries.
     * @param {enquiriesDeleteManyArgs} args - Arguments to filter Enquiries to delete.
     * @example
     * // Delete a few Enquiries
     * const { count } = await prisma.enquiries.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends enquiriesDeleteManyArgs>(args?: SelectSubset<T, enquiriesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Enquiries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {enquiriesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Enquiries
     * const enquiries = await prisma.enquiries.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends enquiriesUpdateManyArgs>(args: SelectSubset<T, enquiriesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Enquiries and returns the data updated in the database.
     * @param {enquiriesUpdateManyAndReturnArgs} args - Arguments to update many Enquiries.
     * @example
     * // Update many Enquiries
     * const enquiries = await prisma.enquiries.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Enquiries and only return the `id`
     * const enquiriesWithIdOnly = await prisma.enquiries.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends enquiriesUpdateManyAndReturnArgs>(args: SelectSubset<T, enquiriesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Enquiries.
     * @param {enquiriesUpsertArgs} args - Arguments to update or create a Enquiries.
     * @example
     * // Update or create a Enquiries
     * const enquiries = await prisma.enquiries.upsert({
     *   create: {
     *     // ... data to create a Enquiries
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Enquiries we want to update
     *   }
     * })
     */
    upsert<T extends enquiriesUpsertArgs>(args: SelectSubset<T, enquiriesUpsertArgs<ExtArgs>>): Prisma__enquiriesClient<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Enquiries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {enquiriesCountArgs} args - Arguments to filter Enquiries to count.
     * @example
     * // Count the number of Enquiries
     * const count = await prisma.enquiries.count({
     *   where: {
     *     // ... the filter for the Enquiries we want to count
     *   }
     * })
    **/
    count<T extends enquiriesCountArgs>(
      args?: Subset<T, enquiriesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EnquiriesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Enquiries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EnquiriesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EnquiriesAggregateArgs>(args: Subset<T, EnquiriesAggregateArgs>): Prisma.PrismaPromise<GetEnquiriesAggregateType<T>>

    /**
     * Group by Enquiries.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {enquiriesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends enquiriesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: enquiriesGroupByArgs['orderBy'] }
        : { orderBy?: enquiriesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, enquiriesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEnquiriesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the enquiries model
   */
  readonly fields: enquiriesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for enquiries.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__enquiriesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    users<T extends enquiries$usersArgs<ExtArgs> = {}>(args?: Subset<T, enquiries$usersArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    labs<T extends labsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, labsDefaultArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the enquiries model
   */
  interface enquiriesFieldRefs {
    readonly id: FieldRef<"enquiries", 'Int'>
    readonly tracking_number: FieldRef<"enquiries", 'String'>
    readonly student_name: FieldRef<"enquiries", 'String'>
    readonly student_number: FieldRef<"enquiries", 'String'>
    readonly category: FieldRef<"enquiries", 'String'>
    readonly description: FieldRef<"enquiries", 'String'>
    readonly status: FieldRef<"enquiries", 'String'>
    readonly resolution_note: FieldRef<"enquiries", 'String'>
    readonly lab_id: FieldRef<"enquiries", 'Int'>
    readonly assigned_to: FieldRef<"enquiries", 'Int'>
    readonly escalated: FieldRef<"enquiries", 'Boolean'>
    readonly created_at: FieldRef<"enquiries", 'DateTime'>
    readonly escalation_reason: FieldRef<"enquiries", 'String'>
    readonly not_resolved_reason: FieldRef<"enquiries", 'String'>
    readonly assigned_by: FieldRef<"enquiries", 'Int'>
    readonly closed_by: FieldRef<"enquiries", 'Int'>
    readonly escalated_at: FieldRef<"enquiries", 'DateTime'>
    readonly assigned_at: FieldRef<"enquiries", 'DateTime'>
    readonly in_progress_at: FieldRef<"enquiries", 'DateTime'>
    readonly resolved_at: FieldRef<"enquiries", 'DateTime'>
    readonly closed_at: FieldRef<"enquiries", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * enquiries findUnique
   */
  export type enquiriesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    /**
     * Filter, which enquiries to fetch.
     */
    where: enquiriesWhereUniqueInput
  }

  /**
   * enquiries findUniqueOrThrow
   */
  export type enquiriesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    /**
     * Filter, which enquiries to fetch.
     */
    where: enquiriesWhereUniqueInput
  }

  /**
   * enquiries findFirst
   */
  export type enquiriesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    /**
     * Filter, which enquiries to fetch.
     */
    where?: enquiriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of enquiries to fetch.
     */
    orderBy?: enquiriesOrderByWithRelationInput | enquiriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for enquiries.
     */
    cursor?: enquiriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` enquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` enquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of enquiries.
     */
    distinct?: EnquiriesScalarFieldEnum | EnquiriesScalarFieldEnum[]
  }

  /**
   * enquiries findFirstOrThrow
   */
  export type enquiriesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    /**
     * Filter, which enquiries to fetch.
     */
    where?: enquiriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of enquiries to fetch.
     */
    orderBy?: enquiriesOrderByWithRelationInput | enquiriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for enquiries.
     */
    cursor?: enquiriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` enquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` enquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of enquiries.
     */
    distinct?: EnquiriesScalarFieldEnum | EnquiriesScalarFieldEnum[]
  }

  /**
   * enquiries findMany
   */
  export type enquiriesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    /**
     * Filter, which enquiries to fetch.
     */
    where?: enquiriesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of enquiries to fetch.
     */
    orderBy?: enquiriesOrderByWithRelationInput | enquiriesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing enquiries.
     */
    cursor?: enquiriesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` enquiries from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` enquiries.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of enquiries.
     */
    distinct?: EnquiriesScalarFieldEnum | EnquiriesScalarFieldEnum[]
  }

  /**
   * enquiries create
   */
  export type enquiriesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    /**
     * The data needed to create a enquiries.
     */
    data: XOR<enquiriesCreateInput, enquiriesUncheckedCreateInput>
  }

  /**
   * enquiries createMany
   */
  export type enquiriesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many enquiries.
     */
    data: enquiriesCreateManyInput | enquiriesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * enquiries createManyAndReturn
   */
  export type enquiriesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * The data used to create many enquiries.
     */
    data: enquiriesCreateManyInput | enquiriesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * enquiries update
   */
  export type enquiriesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    /**
     * The data needed to update a enquiries.
     */
    data: XOR<enquiriesUpdateInput, enquiriesUncheckedUpdateInput>
    /**
     * Choose, which enquiries to update.
     */
    where: enquiriesWhereUniqueInput
  }

  /**
   * enquiries updateMany
   */
  export type enquiriesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update enquiries.
     */
    data: XOR<enquiriesUpdateManyMutationInput, enquiriesUncheckedUpdateManyInput>
    /**
     * Filter which enquiries to update
     */
    where?: enquiriesWhereInput
    /**
     * Limit how many enquiries to update.
     */
    limit?: number
  }

  /**
   * enquiries updateManyAndReturn
   */
  export type enquiriesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * The data used to update enquiries.
     */
    data: XOR<enquiriesUpdateManyMutationInput, enquiriesUncheckedUpdateManyInput>
    /**
     * Filter which enquiries to update
     */
    where?: enquiriesWhereInput
    /**
     * Limit how many enquiries to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * enquiries upsert
   */
  export type enquiriesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    /**
     * The filter to search for the enquiries to update in case it exists.
     */
    where: enquiriesWhereUniqueInput
    /**
     * In case the enquiries found by the `where` argument doesn't exist, create a new enquiries with this data.
     */
    create: XOR<enquiriesCreateInput, enquiriesUncheckedCreateInput>
    /**
     * In case the enquiries was found with the provided `where` argument, update it with this data.
     */
    update: XOR<enquiriesUpdateInput, enquiriesUncheckedUpdateInput>
  }

  /**
   * enquiries delete
   */
  export type enquiriesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    /**
     * Filter which enquiries to delete.
     */
    where: enquiriesWhereUniqueInput
  }

  /**
   * enquiries deleteMany
   */
  export type enquiriesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which enquiries to delete
     */
    where?: enquiriesWhereInput
    /**
     * Limit how many enquiries to delete.
     */
    limit?: number
  }

  /**
   * enquiries.users
   */
  export type enquiries$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    where?: usersWhereInput
  }

  /**
   * enquiries without action
   */
  export type enquiriesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
  }


  /**
   * Model labs
   */

  export type AggregateLabs = {
    _count: LabsCountAggregateOutputType | null
    _avg: LabsAvgAggregateOutputType | null
    _sum: LabsSumAggregateOutputType | null
    _min: LabsMinAggregateOutputType | null
    _max: LabsMaxAggregateOutputType | null
  }

  export type LabsAvgAggregateOutputType = {
    id: number | null
    province_id: number | null
    latitude: number | null
    longitude: number | null
    radius_meters: number | null
  }

  export type LabsSumAggregateOutputType = {
    id: number | null
    province_id: number | null
    latitude: number | null
    longitude: number | null
    radius_meters: number | null
  }

  export type LabsMinAggregateOutputType = {
    id: number | null
    name: string | null
    province_id: number | null
    latitude: number | null
    longitude: number | null
    radius_meters: number | null
  }

  export type LabsMaxAggregateOutputType = {
    id: number | null
    name: string | null
    province_id: number | null
    latitude: number | null
    longitude: number | null
    radius_meters: number | null
  }

  export type LabsCountAggregateOutputType = {
    id: number
    name: number
    province_id: number
    latitude: number
    longitude: number
    radius_meters: number
    _all: number
  }


  export type LabsAvgAggregateInputType = {
    id?: true
    province_id?: true
    latitude?: true
    longitude?: true
    radius_meters?: true
  }

  export type LabsSumAggregateInputType = {
    id?: true
    province_id?: true
    latitude?: true
    longitude?: true
    radius_meters?: true
  }

  export type LabsMinAggregateInputType = {
    id?: true
    name?: true
    province_id?: true
    latitude?: true
    longitude?: true
    radius_meters?: true
  }

  export type LabsMaxAggregateInputType = {
    id?: true
    name?: true
    province_id?: true
    latitude?: true
    longitude?: true
    radius_meters?: true
  }

  export type LabsCountAggregateInputType = {
    id?: true
    name?: true
    province_id?: true
    latitude?: true
    longitude?: true
    radius_meters?: true
    _all?: true
  }

  export type LabsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which labs to aggregate.
     */
    where?: labsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of labs to fetch.
     */
    orderBy?: labsOrderByWithRelationInput | labsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: labsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` labs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` labs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned labs
    **/
    _count?: true | LabsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LabsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LabsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LabsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LabsMaxAggregateInputType
  }

  export type GetLabsAggregateType<T extends LabsAggregateArgs> = {
        [P in keyof T & keyof AggregateLabs]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLabs[P]>
      : GetScalarType<T[P], AggregateLabs[P]>
  }




  export type labsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: labsWhereInput
    orderBy?: labsOrderByWithAggregationInput | labsOrderByWithAggregationInput[]
    by: LabsScalarFieldEnum[] | LabsScalarFieldEnum
    having?: labsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LabsCountAggregateInputType | true
    _avg?: LabsAvgAggregateInputType
    _sum?: LabsSumAggregateInputType
    _min?: LabsMinAggregateInputType
    _max?: LabsMaxAggregateInputType
  }

  export type LabsGroupByOutputType = {
    id: number
    name: string
    province_id: number
    latitude: number
    longitude: number
    radius_meters: number
    _count: LabsCountAggregateOutputType | null
    _avg: LabsAvgAggregateOutputType | null
    _sum: LabsSumAggregateOutputType | null
    _min: LabsMinAggregateOutputType | null
    _max: LabsMaxAggregateOutputType | null
  }

  type GetLabsGroupByPayload<T extends labsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LabsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LabsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LabsGroupByOutputType[P]>
            : GetScalarType<T[P], LabsGroupByOutputType[P]>
        }
      >
    >


  export type labsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    province_id?: boolean
    latitude?: boolean
    longitude?: boolean
    radius_meters?: boolean
    assets?: boolean | labs$assetsArgs<ExtArgs>
    attendance_logs?: boolean | labs$attendance_logsArgs<ExtArgs>
    enquiries?: boolean | labs$enquiriesArgs<ExtArgs>
    provinces?: boolean | provincesDefaultArgs<ExtArgs>
    programmes?: boolean | labs$programmesArgs<ExtArgs>
    users?: boolean | labs$usersArgs<ExtArgs>
    visitors?: boolean | labs$visitorsArgs<ExtArgs>
    _count?: boolean | LabsCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["labs"]>

  export type labsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    province_id?: boolean
    latitude?: boolean
    longitude?: boolean
    radius_meters?: boolean
    provinces?: boolean | provincesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["labs"]>

  export type labsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    province_id?: boolean
    latitude?: boolean
    longitude?: boolean
    radius_meters?: boolean
    provinces?: boolean | provincesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["labs"]>

  export type labsSelectScalar = {
    id?: boolean
    name?: boolean
    province_id?: boolean
    latitude?: boolean
    longitude?: boolean
    radius_meters?: boolean
  }

  export type labsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "province_id" | "latitude" | "longitude" | "radius_meters", ExtArgs["result"]["labs"]>
  export type labsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    assets?: boolean | labs$assetsArgs<ExtArgs>
    attendance_logs?: boolean | labs$attendance_logsArgs<ExtArgs>
    enquiries?: boolean | labs$enquiriesArgs<ExtArgs>
    provinces?: boolean | provincesDefaultArgs<ExtArgs>
    programmes?: boolean | labs$programmesArgs<ExtArgs>
    users?: boolean | labs$usersArgs<ExtArgs>
    visitors?: boolean | labs$visitorsArgs<ExtArgs>
    _count?: boolean | LabsCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type labsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    provinces?: boolean | provincesDefaultArgs<ExtArgs>
  }
  export type labsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    provinces?: boolean | provincesDefaultArgs<ExtArgs>
  }

  export type $labsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "labs"
    objects: {
      assets: Prisma.$assetsPayload<ExtArgs>[]
      attendance_logs: Prisma.$attendance_logsPayload<ExtArgs>[]
      enquiries: Prisma.$enquiriesPayload<ExtArgs>[]
      provinces: Prisma.$provincesPayload<ExtArgs>
      programmes: Prisma.$programmesPayload<ExtArgs>[]
      users: Prisma.$usersPayload<ExtArgs>[]
      visitors: Prisma.$visitorsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      province_id: number
      latitude: number
      longitude: number
      radius_meters: number
    }, ExtArgs["result"]["labs"]>
    composites: {}
  }

  type labsGetPayload<S extends boolean | null | undefined | labsDefaultArgs> = $Result.GetResult<Prisma.$labsPayload, S>

  type labsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<labsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: LabsCountAggregateInputType | true
    }

  export interface labsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['labs'], meta: { name: 'labs' } }
    /**
     * Find zero or one Labs that matches the filter.
     * @param {labsFindUniqueArgs} args - Arguments to find a Labs
     * @example
     * // Get one Labs
     * const labs = await prisma.labs.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends labsFindUniqueArgs>(args: SelectSubset<T, labsFindUniqueArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Labs that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {labsFindUniqueOrThrowArgs} args - Arguments to find a Labs
     * @example
     * // Get one Labs
     * const labs = await prisma.labs.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends labsFindUniqueOrThrowArgs>(args: SelectSubset<T, labsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Labs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {labsFindFirstArgs} args - Arguments to find a Labs
     * @example
     * // Get one Labs
     * const labs = await prisma.labs.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends labsFindFirstArgs>(args?: SelectSubset<T, labsFindFirstArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Labs that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {labsFindFirstOrThrowArgs} args - Arguments to find a Labs
     * @example
     * // Get one Labs
     * const labs = await prisma.labs.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends labsFindFirstOrThrowArgs>(args?: SelectSubset<T, labsFindFirstOrThrowArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Labs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {labsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Labs
     * const labs = await prisma.labs.findMany()
     * 
     * // Get first 10 Labs
     * const labs = await prisma.labs.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const labsWithIdOnly = await prisma.labs.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends labsFindManyArgs>(args?: SelectSubset<T, labsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Labs.
     * @param {labsCreateArgs} args - Arguments to create a Labs.
     * @example
     * // Create one Labs
     * const Labs = await prisma.labs.create({
     *   data: {
     *     // ... data to create a Labs
     *   }
     * })
     * 
     */
    create<T extends labsCreateArgs>(args: SelectSubset<T, labsCreateArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Labs.
     * @param {labsCreateManyArgs} args - Arguments to create many Labs.
     * @example
     * // Create many Labs
     * const labs = await prisma.labs.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends labsCreateManyArgs>(args?: SelectSubset<T, labsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Labs and returns the data saved in the database.
     * @param {labsCreateManyAndReturnArgs} args - Arguments to create many Labs.
     * @example
     * // Create many Labs
     * const labs = await prisma.labs.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Labs and only return the `id`
     * const labsWithIdOnly = await prisma.labs.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends labsCreateManyAndReturnArgs>(args?: SelectSubset<T, labsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Labs.
     * @param {labsDeleteArgs} args - Arguments to delete one Labs.
     * @example
     * // Delete one Labs
     * const Labs = await prisma.labs.delete({
     *   where: {
     *     // ... filter to delete one Labs
     *   }
     * })
     * 
     */
    delete<T extends labsDeleteArgs>(args: SelectSubset<T, labsDeleteArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Labs.
     * @param {labsUpdateArgs} args - Arguments to update one Labs.
     * @example
     * // Update one Labs
     * const labs = await prisma.labs.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends labsUpdateArgs>(args: SelectSubset<T, labsUpdateArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Labs.
     * @param {labsDeleteManyArgs} args - Arguments to filter Labs to delete.
     * @example
     * // Delete a few Labs
     * const { count } = await prisma.labs.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends labsDeleteManyArgs>(args?: SelectSubset<T, labsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Labs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {labsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Labs
     * const labs = await prisma.labs.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends labsUpdateManyArgs>(args: SelectSubset<T, labsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Labs and returns the data updated in the database.
     * @param {labsUpdateManyAndReturnArgs} args - Arguments to update many Labs.
     * @example
     * // Update many Labs
     * const labs = await prisma.labs.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Labs and only return the `id`
     * const labsWithIdOnly = await prisma.labs.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends labsUpdateManyAndReturnArgs>(args: SelectSubset<T, labsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Labs.
     * @param {labsUpsertArgs} args - Arguments to update or create a Labs.
     * @example
     * // Update or create a Labs
     * const labs = await prisma.labs.upsert({
     *   create: {
     *     // ... data to create a Labs
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Labs we want to update
     *   }
     * })
     */
    upsert<T extends labsUpsertArgs>(args: SelectSubset<T, labsUpsertArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Labs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {labsCountArgs} args - Arguments to filter Labs to count.
     * @example
     * // Count the number of Labs
     * const count = await prisma.labs.count({
     *   where: {
     *     // ... the filter for the Labs we want to count
     *   }
     * })
    **/
    count<T extends labsCountArgs>(
      args?: Subset<T, labsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LabsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Labs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LabsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LabsAggregateArgs>(args: Subset<T, LabsAggregateArgs>): Prisma.PrismaPromise<GetLabsAggregateType<T>>

    /**
     * Group by Labs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {labsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends labsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: labsGroupByArgs['orderBy'] }
        : { orderBy?: labsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, labsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLabsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the labs model
   */
  readonly fields: labsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for labs.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__labsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    assets<T extends labs$assetsArgs<ExtArgs> = {}>(args?: Subset<T, labs$assetsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    attendance_logs<T extends labs$attendance_logsArgs<ExtArgs> = {}>(args?: Subset<T, labs$attendance_logsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    enquiries<T extends labs$enquiriesArgs<ExtArgs> = {}>(args?: Subset<T, labs$enquiriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    provinces<T extends provincesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, provincesDefaultArgs<ExtArgs>>): Prisma__provincesClient<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    programmes<T extends labs$programmesArgs<ExtArgs> = {}>(args?: Subset<T, labs$programmesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    users<T extends labs$usersArgs<ExtArgs> = {}>(args?: Subset<T, labs$usersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    visitors<T extends labs$visitorsArgs<ExtArgs> = {}>(args?: Subset<T, labs$visitorsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$visitorsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the labs model
   */
  interface labsFieldRefs {
    readonly id: FieldRef<"labs", 'Int'>
    readonly name: FieldRef<"labs", 'String'>
    readonly province_id: FieldRef<"labs", 'Int'>
    readonly latitude: FieldRef<"labs", 'Float'>
    readonly longitude: FieldRef<"labs", 'Float'>
    readonly radius_meters: FieldRef<"labs", 'Float'>
  }
    

  // Custom InputTypes
  /**
   * labs findUnique
   */
  export type labsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    /**
     * Filter, which labs to fetch.
     */
    where: labsWhereUniqueInput
  }

  /**
   * labs findUniqueOrThrow
   */
  export type labsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    /**
     * Filter, which labs to fetch.
     */
    where: labsWhereUniqueInput
  }

  /**
   * labs findFirst
   */
  export type labsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    /**
     * Filter, which labs to fetch.
     */
    where?: labsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of labs to fetch.
     */
    orderBy?: labsOrderByWithRelationInput | labsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for labs.
     */
    cursor?: labsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` labs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` labs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of labs.
     */
    distinct?: LabsScalarFieldEnum | LabsScalarFieldEnum[]
  }

  /**
   * labs findFirstOrThrow
   */
  export type labsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    /**
     * Filter, which labs to fetch.
     */
    where?: labsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of labs to fetch.
     */
    orderBy?: labsOrderByWithRelationInput | labsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for labs.
     */
    cursor?: labsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` labs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` labs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of labs.
     */
    distinct?: LabsScalarFieldEnum | LabsScalarFieldEnum[]
  }

  /**
   * labs findMany
   */
  export type labsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    /**
     * Filter, which labs to fetch.
     */
    where?: labsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of labs to fetch.
     */
    orderBy?: labsOrderByWithRelationInput | labsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing labs.
     */
    cursor?: labsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` labs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` labs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of labs.
     */
    distinct?: LabsScalarFieldEnum | LabsScalarFieldEnum[]
  }

  /**
   * labs create
   */
  export type labsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    /**
     * The data needed to create a labs.
     */
    data: XOR<labsCreateInput, labsUncheckedCreateInput>
  }

  /**
   * labs createMany
   */
  export type labsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many labs.
     */
    data: labsCreateManyInput | labsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * labs createManyAndReturn
   */
  export type labsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * The data used to create many labs.
     */
    data: labsCreateManyInput | labsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * labs update
   */
  export type labsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    /**
     * The data needed to update a labs.
     */
    data: XOR<labsUpdateInput, labsUncheckedUpdateInput>
    /**
     * Choose, which labs to update.
     */
    where: labsWhereUniqueInput
  }

  /**
   * labs updateMany
   */
  export type labsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update labs.
     */
    data: XOR<labsUpdateManyMutationInput, labsUncheckedUpdateManyInput>
    /**
     * Filter which labs to update
     */
    where?: labsWhereInput
    /**
     * Limit how many labs to update.
     */
    limit?: number
  }

  /**
   * labs updateManyAndReturn
   */
  export type labsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * The data used to update labs.
     */
    data: XOR<labsUpdateManyMutationInput, labsUncheckedUpdateManyInput>
    /**
     * Filter which labs to update
     */
    where?: labsWhereInput
    /**
     * Limit how many labs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * labs upsert
   */
  export type labsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    /**
     * The filter to search for the labs to update in case it exists.
     */
    where: labsWhereUniqueInput
    /**
     * In case the labs found by the `where` argument doesn't exist, create a new labs with this data.
     */
    create: XOR<labsCreateInput, labsUncheckedCreateInput>
    /**
     * In case the labs was found with the provided `where` argument, update it with this data.
     */
    update: XOR<labsUpdateInput, labsUncheckedUpdateInput>
  }

  /**
   * labs delete
   */
  export type labsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    /**
     * Filter which labs to delete.
     */
    where: labsWhereUniqueInput
  }

  /**
   * labs deleteMany
   */
  export type labsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which labs to delete
     */
    where?: labsWhereInput
    /**
     * Limit how many labs to delete.
     */
    limit?: number
  }

  /**
   * labs.assets
   */
  export type labs$assetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    where?: assetsWhereInput
    orderBy?: assetsOrderByWithRelationInput | assetsOrderByWithRelationInput[]
    cursor?: assetsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AssetsScalarFieldEnum | AssetsScalarFieldEnum[]
  }

  /**
   * labs.attendance_logs
   */
  export type labs$attendance_logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    where?: attendance_logsWhereInput
    orderBy?: attendance_logsOrderByWithRelationInput | attendance_logsOrderByWithRelationInput[]
    cursor?: attendance_logsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Attendance_logsScalarFieldEnum | Attendance_logsScalarFieldEnum[]
  }

  /**
   * labs.enquiries
   */
  export type labs$enquiriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    where?: enquiriesWhereInput
    orderBy?: enquiriesOrderByWithRelationInput | enquiriesOrderByWithRelationInput[]
    cursor?: enquiriesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EnquiriesScalarFieldEnum | EnquiriesScalarFieldEnum[]
  }

  /**
   * labs.programmes
   */
  export type labs$programmesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    where?: programmesWhereInput
    orderBy?: programmesOrderByWithRelationInput | programmesOrderByWithRelationInput[]
    cursor?: programmesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProgrammesScalarFieldEnum | ProgrammesScalarFieldEnum[]
  }

  /**
   * labs.users
   */
  export type labs$usersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    where?: usersWhereInput
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    cursor?: usersWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * labs.visitors
   */
  export type labs$visitorsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the visitors
     */
    select?: visitorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the visitors
     */
    omit?: visitorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: visitorsInclude<ExtArgs> | null
    where?: visitorsWhereInput
    orderBy?: visitorsOrderByWithRelationInput | visitorsOrderByWithRelationInput[]
    cursor?: visitorsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VisitorsScalarFieldEnum | VisitorsScalarFieldEnum[]
  }

  /**
   * labs without action
   */
  export type labsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
  }


  /**
   * Model programme_facilitators
   */

  export type AggregateProgramme_facilitators = {
    _count: Programme_facilitatorsCountAggregateOutputType | null
    _avg: Programme_facilitatorsAvgAggregateOutputType | null
    _sum: Programme_facilitatorsSumAggregateOutputType | null
    _min: Programme_facilitatorsMinAggregateOutputType | null
    _max: Programme_facilitatorsMaxAggregateOutputType | null
  }

  export type Programme_facilitatorsAvgAggregateOutputType = {
    programme_id: number | null
    user_id: number | null
  }

  export type Programme_facilitatorsSumAggregateOutputType = {
    programme_id: number | null
    user_id: number | null
  }

  export type Programme_facilitatorsMinAggregateOutputType = {
    programme_id: number | null
    user_id: number | null
  }

  export type Programme_facilitatorsMaxAggregateOutputType = {
    programme_id: number | null
    user_id: number | null
  }

  export type Programme_facilitatorsCountAggregateOutputType = {
    programme_id: number
    user_id: number
    _all: number
  }


  export type Programme_facilitatorsAvgAggregateInputType = {
    programme_id?: true
    user_id?: true
  }

  export type Programme_facilitatorsSumAggregateInputType = {
    programme_id?: true
    user_id?: true
  }

  export type Programme_facilitatorsMinAggregateInputType = {
    programme_id?: true
    user_id?: true
  }

  export type Programme_facilitatorsMaxAggregateInputType = {
    programme_id?: true
    user_id?: true
  }

  export type Programme_facilitatorsCountAggregateInputType = {
    programme_id?: true
    user_id?: true
    _all?: true
  }

  export type Programme_facilitatorsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which programme_facilitators to aggregate.
     */
    where?: programme_facilitatorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of programme_facilitators to fetch.
     */
    orderBy?: programme_facilitatorsOrderByWithRelationInput | programme_facilitatorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: programme_facilitatorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` programme_facilitators from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` programme_facilitators.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned programme_facilitators
    **/
    _count?: true | Programme_facilitatorsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Programme_facilitatorsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Programme_facilitatorsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Programme_facilitatorsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Programme_facilitatorsMaxAggregateInputType
  }

  export type GetProgramme_facilitatorsAggregateType<T extends Programme_facilitatorsAggregateArgs> = {
        [P in keyof T & keyof AggregateProgramme_facilitators]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProgramme_facilitators[P]>
      : GetScalarType<T[P], AggregateProgramme_facilitators[P]>
  }




  export type programme_facilitatorsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: programme_facilitatorsWhereInput
    orderBy?: programme_facilitatorsOrderByWithAggregationInput | programme_facilitatorsOrderByWithAggregationInput[]
    by: Programme_facilitatorsScalarFieldEnum[] | Programme_facilitatorsScalarFieldEnum
    having?: programme_facilitatorsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Programme_facilitatorsCountAggregateInputType | true
    _avg?: Programme_facilitatorsAvgAggregateInputType
    _sum?: Programme_facilitatorsSumAggregateInputType
    _min?: Programme_facilitatorsMinAggregateInputType
    _max?: Programme_facilitatorsMaxAggregateInputType
  }

  export type Programme_facilitatorsGroupByOutputType = {
    programme_id: number
    user_id: number
    _count: Programme_facilitatorsCountAggregateOutputType | null
    _avg: Programme_facilitatorsAvgAggregateOutputType | null
    _sum: Programme_facilitatorsSumAggregateOutputType | null
    _min: Programme_facilitatorsMinAggregateOutputType | null
    _max: Programme_facilitatorsMaxAggregateOutputType | null
  }

  type GetProgramme_facilitatorsGroupByPayload<T extends programme_facilitatorsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Programme_facilitatorsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Programme_facilitatorsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Programme_facilitatorsGroupByOutputType[P]>
            : GetScalarType<T[P], Programme_facilitatorsGroupByOutputType[P]>
        }
      >
    >


  export type programme_facilitatorsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    programme_id?: boolean
    user_id?: boolean
    programmes?: boolean | programmesDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["programme_facilitators"]>

  export type programme_facilitatorsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    programme_id?: boolean
    user_id?: boolean
    programmes?: boolean | programmesDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["programme_facilitators"]>

  export type programme_facilitatorsSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    programme_id?: boolean
    user_id?: boolean
    programmes?: boolean | programmesDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["programme_facilitators"]>

  export type programme_facilitatorsSelectScalar = {
    programme_id?: boolean
    user_id?: boolean
  }

  export type programme_facilitatorsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"programme_id" | "user_id", ExtArgs["result"]["programme_facilitators"]>
  export type programme_facilitatorsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programmes?: boolean | programmesDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }
  export type programme_facilitatorsIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programmes?: boolean | programmesDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }
  export type programme_facilitatorsIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programmes?: boolean | programmesDefaultArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
  }

  export type $programme_facilitatorsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "programme_facilitators"
    objects: {
      programmes: Prisma.$programmesPayload<ExtArgs>
      users: Prisma.$usersPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      programme_id: number
      user_id: number
    }, ExtArgs["result"]["programme_facilitators"]>
    composites: {}
  }

  type programme_facilitatorsGetPayload<S extends boolean | null | undefined | programme_facilitatorsDefaultArgs> = $Result.GetResult<Prisma.$programme_facilitatorsPayload, S>

  type programme_facilitatorsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<programme_facilitatorsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Programme_facilitatorsCountAggregateInputType | true
    }

  export interface programme_facilitatorsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['programme_facilitators'], meta: { name: 'programme_facilitators' } }
    /**
     * Find zero or one Programme_facilitators that matches the filter.
     * @param {programme_facilitatorsFindUniqueArgs} args - Arguments to find a Programme_facilitators
     * @example
     * // Get one Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends programme_facilitatorsFindUniqueArgs>(args: SelectSubset<T, programme_facilitatorsFindUniqueArgs<ExtArgs>>): Prisma__programme_facilitatorsClient<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Programme_facilitators that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {programme_facilitatorsFindUniqueOrThrowArgs} args - Arguments to find a Programme_facilitators
     * @example
     * // Get one Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends programme_facilitatorsFindUniqueOrThrowArgs>(args: SelectSubset<T, programme_facilitatorsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__programme_facilitatorsClient<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Programme_facilitators that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programme_facilitatorsFindFirstArgs} args - Arguments to find a Programme_facilitators
     * @example
     * // Get one Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends programme_facilitatorsFindFirstArgs>(args?: SelectSubset<T, programme_facilitatorsFindFirstArgs<ExtArgs>>): Prisma__programme_facilitatorsClient<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Programme_facilitators that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programme_facilitatorsFindFirstOrThrowArgs} args - Arguments to find a Programme_facilitators
     * @example
     * // Get one Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends programme_facilitatorsFindFirstOrThrowArgs>(args?: SelectSubset<T, programme_facilitatorsFindFirstOrThrowArgs<ExtArgs>>): Prisma__programme_facilitatorsClient<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Programme_facilitators that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programme_facilitatorsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.findMany()
     * 
     * // Get first 10 Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.findMany({ take: 10 })
     * 
     * // Only select the `programme_id`
     * const programme_facilitatorsWithProgramme_idOnly = await prisma.programme_facilitators.findMany({ select: { programme_id: true } })
     * 
     */
    findMany<T extends programme_facilitatorsFindManyArgs>(args?: SelectSubset<T, programme_facilitatorsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Programme_facilitators.
     * @param {programme_facilitatorsCreateArgs} args - Arguments to create a Programme_facilitators.
     * @example
     * // Create one Programme_facilitators
     * const Programme_facilitators = await prisma.programme_facilitators.create({
     *   data: {
     *     // ... data to create a Programme_facilitators
     *   }
     * })
     * 
     */
    create<T extends programme_facilitatorsCreateArgs>(args: SelectSubset<T, programme_facilitatorsCreateArgs<ExtArgs>>): Prisma__programme_facilitatorsClient<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Programme_facilitators.
     * @param {programme_facilitatorsCreateManyArgs} args - Arguments to create many Programme_facilitators.
     * @example
     * // Create many Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends programme_facilitatorsCreateManyArgs>(args?: SelectSubset<T, programme_facilitatorsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Programme_facilitators and returns the data saved in the database.
     * @param {programme_facilitatorsCreateManyAndReturnArgs} args - Arguments to create many Programme_facilitators.
     * @example
     * // Create many Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Programme_facilitators and only return the `programme_id`
     * const programme_facilitatorsWithProgramme_idOnly = await prisma.programme_facilitators.createManyAndReturn({
     *   select: { programme_id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends programme_facilitatorsCreateManyAndReturnArgs>(args?: SelectSubset<T, programme_facilitatorsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Programme_facilitators.
     * @param {programme_facilitatorsDeleteArgs} args - Arguments to delete one Programme_facilitators.
     * @example
     * // Delete one Programme_facilitators
     * const Programme_facilitators = await prisma.programme_facilitators.delete({
     *   where: {
     *     // ... filter to delete one Programme_facilitators
     *   }
     * })
     * 
     */
    delete<T extends programme_facilitatorsDeleteArgs>(args: SelectSubset<T, programme_facilitatorsDeleteArgs<ExtArgs>>): Prisma__programme_facilitatorsClient<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Programme_facilitators.
     * @param {programme_facilitatorsUpdateArgs} args - Arguments to update one Programme_facilitators.
     * @example
     * // Update one Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends programme_facilitatorsUpdateArgs>(args: SelectSubset<T, programme_facilitatorsUpdateArgs<ExtArgs>>): Prisma__programme_facilitatorsClient<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Programme_facilitators.
     * @param {programme_facilitatorsDeleteManyArgs} args - Arguments to filter Programme_facilitators to delete.
     * @example
     * // Delete a few Programme_facilitators
     * const { count } = await prisma.programme_facilitators.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends programme_facilitatorsDeleteManyArgs>(args?: SelectSubset<T, programme_facilitatorsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Programme_facilitators.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programme_facilitatorsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends programme_facilitatorsUpdateManyArgs>(args: SelectSubset<T, programme_facilitatorsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Programme_facilitators and returns the data updated in the database.
     * @param {programme_facilitatorsUpdateManyAndReturnArgs} args - Arguments to update many Programme_facilitators.
     * @example
     * // Update many Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Programme_facilitators and only return the `programme_id`
     * const programme_facilitatorsWithProgramme_idOnly = await prisma.programme_facilitators.updateManyAndReturn({
     *   select: { programme_id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends programme_facilitatorsUpdateManyAndReturnArgs>(args: SelectSubset<T, programme_facilitatorsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Programme_facilitators.
     * @param {programme_facilitatorsUpsertArgs} args - Arguments to update or create a Programme_facilitators.
     * @example
     * // Update or create a Programme_facilitators
     * const programme_facilitators = await prisma.programme_facilitators.upsert({
     *   create: {
     *     // ... data to create a Programme_facilitators
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Programme_facilitators we want to update
     *   }
     * })
     */
    upsert<T extends programme_facilitatorsUpsertArgs>(args: SelectSubset<T, programme_facilitatorsUpsertArgs<ExtArgs>>): Prisma__programme_facilitatorsClient<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Programme_facilitators.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programme_facilitatorsCountArgs} args - Arguments to filter Programme_facilitators to count.
     * @example
     * // Count the number of Programme_facilitators
     * const count = await prisma.programme_facilitators.count({
     *   where: {
     *     // ... the filter for the Programme_facilitators we want to count
     *   }
     * })
    **/
    count<T extends programme_facilitatorsCountArgs>(
      args?: Subset<T, programme_facilitatorsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Programme_facilitatorsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Programme_facilitators.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Programme_facilitatorsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Programme_facilitatorsAggregateArgs>(args: Subset<T, Programme_facilitatorsAggregateArgs>): Prisma.PrismaPromise<GetProgramme_facilitatorsAggregateType<T>>

    /**
     * Group by Programme_facilitators.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programme_facilitatorsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends programme_facilitatorsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: programme_facilitatorsGroupByArgs['orderBy'] }
        : { orderBy?: programme_facilitatorsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, programme_facilitatorsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProgramme_facilitatorsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the programme_facilitators model
   */
  readonly fields: programme_facilitatorsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for programme_facilitators.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__programme_facilitatorsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    programmes<T extends programmesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, programmesDefaultArgs<ExtArgs>>): Prisma__programmesClient<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the programme_facilitators model
   */
  interface programme_facilitatorsFieldRefs {
    readonly programme_id: FieldRef<"programme_facilitators", 'Int'>
    readonly user_id: FieldRef<"programme_facilitators", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * programme_facilitators findUnique
   */
  export type programme_facilitatorsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    /**
     * Filter, which programme_facilitators to fetch.
     */
    where: programme_facilitatorsWhereUniqueInput
  }

  /**
   * programme_facilitators findUniqueOrThrow
   */
  export type programme_facilitatorsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    /**
     * Filter, which programme_facilitators to fetch.
     */
    where: programme_facilitatorsWhereUniqueInput
  }

  /**
   * programme_facilitators findFirst
   */
  export type programme_facilitatorsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    /**
     * Filter, which programme_facilitators to fetch.
     */
    where?: programme_facilitatorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of programme_facilitators to fetch.
     */
    orderBy?: programme_facilitatorsOrderByWithRelationInput | programme_facilitatorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for programme_facilitators.
     */
    cursor?: programme_facilitatorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` programme_facilitators from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` programme_facilitators.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of programme_facilitators.
     */
    distinct?: Programme_facilitatorsScalarFieldEnum | Programme_facilitatorsScalarFieldEnum[]
  }

  /**
   * programme_facilitators findFirstOrThrow
   */
  export type programme_facilitatorsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    /**
     * Filter, which programme_facilitators to fetch.
     */
    where?: programme_facilitatorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of programme_facilitators to fetch.
     */
    orderBy?: programme_facilitatorsOrderByWithRelationInput | programme_facilitatorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for programme_facilitators.
     */
    cursor?: programme_facilitatorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` programme_facilitators from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` programme_facilitators.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of programme_facilitators.
     */
    distinct?: Programme_facilitatorsScalarFieldEnum | Programme_facilitatorsScalarFieldEnum[]
  }

  /**
   * programme_facilitators findMany
   */
  export type programme_facilitatorsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    /**
     * Filter, which programme_facilitators to fetch.
     */
    where?: programme_facilitatorsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of programme_facilitators to fetch.
     */
    orderBy?: programme_facilitatorsOrderByWithRelationInput | programme_facilitatorsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing programme_facilitators.
     */
    cursor?: programme_facilitatorsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` programme_facilitators from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` programme_facilitators.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of programme_facilitators.
     */
    distinct?: Programme_facilitatorsScalarFieldEnum | Programme_facilitatorsScalarFieldEnum[]
  }

  /**
   * programme_facilitators create
   */
  export type programme_facilitatorsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    /**
     * The data needed to create a programme_facilitators.
     */
    data: XOR<programme_facilitatorsCreateInput, programme_facilitatorsUncheckedCreateInput>
  }

  /**
   * programme_facilitators createMany
   */
  export type programme_facilitatorsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many programme_facilitators.
     */
    data: programme_facilitatorsCreateManyInput | programme_facilitatorsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * programme_facilitators createManyAndReturn
   */
  export type programme_facilitatorsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * The data used to create many programme_facilitators.
     */
    data: programme_facilitatorsCreateManyInput | programme_facilitatorsCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * programme_facilitators update
   */
  export type programme_facilitatorsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    /**
     * The data needed to update a programme_facilitators.
     */
    data: XOR<programme_facilitatorsUpdateInput, programme_facilitatorsUncheckedUpdateInput>
    /**
     * Choose, which programme_facilitators to update.
     */
    where: programme_facilitatorsWhereUniqueInput
  }

  /**
   * programme_facilitators updateMany
   */
  export type programme_facilitatorsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update programme_facilitators.
     */
    data: XOR<programme_facilitatorsUpdateManyMutationInput, programme_facilitatorsUncheckedUpdateManyInput>
    /**
     * Filter which programme_facilitators to update
     */
    where?: programme_facilitatorsWhereInput
    /**
     * Limit how many programme_facilitators to update.
     */
    limit?: number
  }

  /**
   * programme_facilitators updateManyAndReturn
   */
  export type programme_facilitatorsUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * The data used to update programme_facilitators.
     */
    data: XOR<programme_facilitatorsUpdateManyMutationInput, programme_facilitatorsUncheckedUpdateManyInput>
    /**
     * Filter which programme_facilitators to update
     */
    where?: programme_facilitatorsWhereInput
    /**
     * Limit how many programme_facilitators to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * programme_facilitators upsert
   */
  export type programme_facilitatorsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    /**
     * The filter to search for the programme_facilitators to update in case it exists.
     */
    where: programme_facilitatorsWhereUniqueInput
    /**
     * In case the programme_facilitators found by the `where` argument doesn't exist, create a new programme_facilitators with this data.
     */
    create: XOR<programme_facilitatorsCreateInput, programme_facilitatorsUncheckedCreateInput>
    /**
     * In case the programme_facilitators was found with the provided `where` argument, update it with this data.
     */
    update: XOR<programme_facilitatorsUpdateInput, programme_facilitatorsUncheckedUpdateInput>
  }

  /**
   * programme_facilitators delete
   */
  export type programme_facilitatorsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    /**
     * Filter which programme_facilitators to delete.
     */
    where: programme_facilitatorsWhereUniqueInput
  }

  /**
   * programme_facilitators deleteMany
   */
  export type programme_facilitatorsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which programme_facilitators to delete
     */
    where?: programme_facilitatorsWhereInput
    /**
     * Limit how many programme_facilitators to delete.
     */
    limit?: number
  }

  /**
   * programme_facilitators without action
   */
  export type programme_facilitatorsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
  }


  /**
   * Model programmes
   */

  export type AggregateProgrammes = {
    _count: ProgrammesCountAggregateOutputType | null
    _avg: ProgrammesAvgAggregateOutputType | null
    _sum: ProgrammesSumAggregateOutputType | null
    _min: ProgrammesMinAggregateOutputType | null
    _max: ProgrammesMaxAggregateOutputType | null
  }

  export type ProgrammesAvgAggregateOutputType = {
    id: number | null
    attendance_count: number | null
    lab_id: number | null
    created_by: number | null
  }

  export type ProgrammesSumAggregateOutputType = {
    id: number | null
    attendance_count: number | null
    lab_id: number | null
    created_by: number | null
  }

  export type ProgrammesMinAggregateOutputType = {
    id: number | null
    title: string | null
    objective: string | null
    target_audience: string | null
    attendance_count: number | null
    activities_done: string | null
    date: Date | null
    start_time: Date | null
    end_time: Date | null
    lab_id: number | null
    created_by: number | null
    created_at: Date | null
  }

  export type ProgrammesMaxAggregateOutputType = {
    id: number | null
    title: string | null
    objective: string | null
    target_audience: string | null
    attendance_count: number | null
    activities_done: string | null
    date: Date | null
    start_time: Date | null
    end_time: Date | null
    lab_id: number | null
    created_by: number | null
    created_at: Date | null
  }

  export type ProgrammesCountAggregateOutputType = {
    id: number
    title: number
    objective: number
    target_audience: number
    attendance_count: number
    activities_done: number
    date: number
    start_time: number
    end_time: number
    lab_id: number
    created_by: number
    created_at: number
    _all: number
  }


  export type ProgrammesAvgAggregateInputType = {
    id?: true
    attendance_count?: true
    lab_id?: true
    created_by?: true
  }

  export type ProgrammesSumAggregateInputType = {
    id?: true
    attendance_count?: true
    lab_id?: true
    created_by?: true
  }

  export type ProgrammesMinAggregateInputType = {
    id?: true
    title?: true
    objective?: true
    target_audience?: true
    attendance_count?: true
    activities_done?: true
    date?: true
    start_time?: true
    end_time?: true
    lab_id?: true
    created_by?: true
    created_at?: true
  }

  export type ProgrammesMaxAggregateInputType = {
    id?: true
    title?: true
    objective?: true
    target_audience?: true
    attendance_count?: true
    activities_done?: true
    date?: true
    start_time?: true
    end_time?: true
    lab_id?: true
    created_by?: true
    created_at?: true
  }

  export type ProgrammesCountAggregateInputType = {
    id?: true
    title?: true
    objective?: true
    target_audience?: true
    attendance_count?: true
    activities_done?: true
    date?: true
    start_time?: true
    end_time?: true
    lab_id?: true
    created_by?: true
    created_at?: true
    _all?: true
  }

  export type ProgrammesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which programmes to aggregate.
     */
    where?: programmesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of programmes to fetch.
     */
    orderBy?: programmesOrderByWithRelationInput | programmesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: programmesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` programmes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` programmes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned programmes
    **/
    _count?: true | ProgrammesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProgrammesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProgrammesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProgrammesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProgrammesMaxAggregateInputType
  }

  export type GetProgrammesAggregateType<T extends ProgrammesAggregateArgs> = {
        [P in keyof T & keyof AggregateProgrammes]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProgrammes[P]>
      : GetScalarType<T[P], AggregateProgrammes[P]>
  }




  export type programmesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: programmesWhereInput
    orderBy?: programmesOrderByWithAggregationInput | programmesOrderByWithAggregationInput[]
    by: ProgrammesScalarFieldEnum[] | ProgrammesScalarFieldEnum
    having?: programmesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProgrammesCountAggregateInputType | true
    _avg?: ProgrammesAvgAggregateInputType
    _sum?: ProgrammesSumAggregateInputType
    _min?: ProgrammesMinAggregateInputType
    _max?: ProgrammesMaxAggregateInputType
  }

  export type ProgrammesGroupByOutputType = {
    id: number
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date
    start_time: Date
    end_time: Date
    lab_id: number
    created_by: number
    created_at: Date | null
    _count: ProgrammesCountAggregateOutputType | null
    _avg: ProgrammesAvgAggregateOutputType | null
    _sum: ProgrammesSumAggregateOutputType | null
    _min: ProgrammesMinAggregateOutputType | null
    _max: ProgrammesMaxAggregateOutputType | null
  }

  type GetProgrammesGroupByPayload<T extends programmesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProgrammesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProgrammesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProgrammesGroupByOutputType[P]>
            : GetScalarType<T[P], ProgrammesGroupByOutputType[P]>
        }
      >
    >


  export type programmesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    objective?: boolean
    target_audience?: boolean
    attendance_count?: boolean
    activities_done?: boolean
    date?: boolean
    start_time?: boolean
    end_time?: boolean
    lab_id?: boolean
    created_by?: boolean
    created_at?: boolean
    programme_facilitators?: boolean | programmes$programme_facilitatorsArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
    _count?: boolean | ProgrammesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["programmes"]>

  export type programmesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    objective?: boolean
    target_audience?: boolean
    attendance_count?: boolean
    activities_done?: boolean
    date?: boolean
    start_time?: boolean
    end_time?: boolean
    lab_id?: boolean
    created_by?: boolean
    created_at?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["programmes"]>

  export type programmesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    objective?: boolean
    target_audience?: boolean
    attendance_count?: boolean
    activities_done?: boolean
    date?: boolean
    start_time?: boolean
    end_time?: boolean
    lab_id?: boolean
    created_by?: boolean
    created_at?: boolean
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["programmes"]>

  export type programmesSelectScalar = {
    id?: boolean
    title?: boolean
    objective?: boolean
    target_audience?: boolean
    attendance_count?: boolean
    activities_done?: boolean
    date?: boolean
    start_time?: boolean
    end_time?: boolean
    lab_id?: boolean
    created_by?: boolean
    created_at?: boolean
  }

  export type programmesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "title" | "objective" | "target_audience" | "attendance_count" | "activities_done" | "date" | "start_time" | "end_time" | "lab_id" | "created_by" | "created_at", ExtArgs["result"]["programmes"]>
  export type programmesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    programme_facilitators?: boolean | programmes$programme_facilitatorsArgs<ExtArgs>
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
    _count?: boolean | ProgrammesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type programmesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }
  export type programmesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    users?: boolean | usersDefaultArgs<ExtArgs>
    labs?: boolean | labsDefaultArgs<ExtArgs>
  }

  export type $programmesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "programmes"
    objects: {
      programme_facilitators: Prisma.$programme_facilitatorsPayload<ExtArgs>[]
      users: Prisma.$usersPayload<ExtArgs>
      labs: Prisma.$labsPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      objective: string
      target_audience: string
      attendance_count: number
      activities_done: string
      date: Date
      start_time: Date
      end_time: Date
      lab_id: number
      created_by: number
      created_at: Date | null
    }, ExtArgs["result"]["programmes"]>
    composites: {}
  }

  type programmesGetPayload<S extends boolean | null | undefined | programmesDefaultArgs> = $Result.GetResult<Prisma.$programmesPayload, S>

  type programmesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<programmesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProgrammesCountAggregateInputType | true
    }

  export interface programmesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['programmes'], meta: { name: 'programmes' } }
    /**
     * Find zero or one Programmes that matches the filter.
     * @param {programmesFindUniqueArgs} args - Arguments to find a Programmes
     * @example
     * // Get one Programmes
     * const programmes = await prisma.programmes.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends programmesFindUniqueArgs>(args: SelectSubset<T, programmesFindUniqueArgs<ExtArgs>>): Prisma__programmesClient<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Programmes that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {programmesFindUniqueOrThrowArgs} args - Arguments to find a Programmes
     * @example
     * // Get one Programmes
     * const programmes = await prisma.programmes.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends programmesFindUniqueOrThrowArgs>(args: SelectSubset<T, programmesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__programmesClient<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Programmes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programmesFindFirstArgs} args - Arguments to find a Programmes
     * @example
     * // Get one Programmes
     * const programmes = await prisma.programmes.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends programmesFindFirstArgs>(args?: SelectSubset<T, programmesFindFirstArgs<ExtArgs>>): Prisma__programmesClient<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Programmes that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programmesFindFirstOrThrowArgs} args - Arguments to find a Programmes
     * @example
     * // Get one Programmes
     * const programmes = await prisma.programmes.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends programmesFindFirstOrThrowArgs>(args?: SelectSubset<T, programmesFindFirstOrThrowArgs<ExtArgs>>): Prisma__programmesClient<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Programmes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programmesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Programmes
     * const programmes = await prisma.programmes.findMany()
     * 
     * // Get first 10 Programmes
     * const programmes = await prisma.programmes.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const programmesWithIdOnly = await prisma.programmes.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends programmesFindManyArgs>(args?: SelectSubset<T, programmesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Programmes.
     * @param {programmesCreateArgs} args - Arguments to create a Programmes.
     * @example
     * // Create one Programmes
     * const Programmes = await prisma.programmes.create({
     *   data: {
     *     // ... data to create a Programmes
     *   }
     * })
     * 
     */
    create<T extends programmesCreateArgs>(args: SelectSubset<T, programmesCreateArgs<ExtArgs>>): Prisma__programmesClient<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Programmes.
     * @param {programmesCreateManyArgs} args - Arguments to create many Programmes.
     * @example
     * // Create many Programmes
     * const programmes = await prisma.programmes.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends programmesCreateManyArgs>(args?: SelectSubset<T, programmesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Programmes and returns the data saved in the database.
     * @param {programmesCreateManyAndReturnArgs} args - Arguments to create many Programmes.
     * @example
     * // Create many Programmes
     * const programmes = await prisma.programmes.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Programmes and only return the `id`
     * const programmesWithIdOnly = await prisma.programmes.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends programmesCreateManyAndReturnArgs>(args?: SelectSubset<T, programmesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Programmes.
     * @param {programmesDeleteArgs} args - Arguments to delete one Programmes.
     * @example
     * // Delete one Programmes
     * const Programmes = await prisma.programmes.delete({
     *   where: {
     *     // ... filter to delete one Programmes
     *   }
     * })
     * 
     */
    delete<T extends programmesDeleteArgs>(args: SelectSubset<T, programmesDeleteArgs<ExtArgs>>): Prisma__programmesClient<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Programmes.
     * @param {programmesUpdateArgs} args - Arguments to update one Programmes.
     * @example
     * // Update one Programmes
     * const programmes = await prisma.programmes.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends programmesUpdateArgs>(args: SelectSubset<T, programmesUpdateArgs<ExtArgs>>): Prisma__programmesClient<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Programmes.
     * @param {programmesDeleteManyArgs} args - Arguments to filter Programmes to delete.
     * @example
     * // Delete a few Programmes
     * const { count } = await prisma.programmes.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends programmesDeleteManyArgs>(args?: SelectSubset<T, programmesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Programmes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programmesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Programmes
     * const programmes = await prisma.programmes.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends programmesUpdateManyArgs>(args: SelectSubset<T, programmesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Programmes and returns the data updated in the database.
     * @param {programmesUpdateManyAndReturnArgs} args - Arguments to update many Programmes.
     * @example
     * // Update many Programmes
     * const programmes = await prisma.programmes.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Programmes and only return the `id`
     * const programmesWithIdOnly = await prisma.programmes.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends programmesUpdateManyAndReturnArgs>(args: SelectSubset<T, programmesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Programmes.
     * @param {programmesUpsertArgs} args - Arguments to update or create a Programmes.
     * @example
     * // Update or create a Programmes
     * const programmes = await prisma.programmes.upsert({
     *   create: {
     *     // ... data to create a Programmes
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Programmes we want to update
     *   }
     * })
     */
    upsert<T extends programmesUpsertArgs>(args: SelectSubset<T, programmesUpsertArgs<ExtArgs>>): Prisma__programmesClient<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Programmes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programmesCountArgs} args - Arguments to filter Programmes to count.
     * @example
     * // Count the number of Programmes
     * const count = await prisma.programmes.count({
     *   where: {
     *     // ... the filter for the Programmes we want to count
     *   }
     * })
    **/
    count<T extends programmesCountArgs>(
      args?: Subset<T, programmesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProgrammesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Programmes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProgrammesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProgrammesAggregateArgs>(args: Subset<T, ProgrammesAggregateArgs>): Prisma.PrismaPromise<GetProgrammesAggregateType<T>>

    /**
     * Group by Programmes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {programmesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends programmesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: programmesGroupByArgs['orderBy'] }
        : { orderBy?: programmesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, programmesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProgrammesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the programmes model
   */
  readonly fields: programmesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for programmes.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__programmesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    programme_facilitators<T extends programmes$programme_facilitatorsArgs<ExtArgs> = {}>(args?: Subset<T, programmes$programme_facilitatorsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    users<T extends usersDefaultArgs<ExtArgs> = {}>(args?: Subset<T, usersDefaultArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    labs<T extends labsDefaultArgs<ExtArgs> = {}>(args?: Subset<T, labsDefaultArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the programmes model
   */
  interface programmesFieldRefs {
    readonly id: FieldRef<"programmes", 'Int'>
    readonly title: FieldRef<"programmes", 'String'>
    readonly objective: FieldRef<"programmes", 'String'>
    readonly target_audience: FieldRef<"programmes", 'String'>
    readonly attendance_count: FieldRef<"programmes", 'Int'>
    readonly activities_done: FieldRef<"programmes", 'String'>
    readonly date: FieldRef<"programmes", 'DateTime'>
    readonly start_time: FieldRef<"programmes", 'DateTime'>
    readonly end_time: FieldRef<"programmes", 'DateTime'>
    readonly lab_id: FieldRef<"programmes", 'Int'>
    readonly created_by: FieldRef<"programmes", 'Int'>
    readonly created_at: FieldRef<"programmes", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * programmes findUnique
   */
  export type programmesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    /**
     * Filter, which programmes to fetch.
     */
    where: programmesWhereUniqueInput
  }

  /**
   * programmes findUniqueOrThrow
   */
  export type programmesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    /**
     * Filter, which programmes to fetch.
     */
    where: programmesWhereUniqueInput
  }

  /**
   * programmes findFirst
   */
  export type programmesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    /**
     * Filter, which programmes to fetch.
     */
    where?: programmesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of programmes to fetch.
     */
    orderBy?: programmesOrderByWithRelationInput | programmesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for programmes.
     */
    cursor?: programmesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` programmes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` programmes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of programmes.
     */
    distinct?: ProgrammesScalarFieldEnum | ProgrammesScalarFieldEnum[]
  }

  /**
   * programmes findFirstOrThrow
   */
  export type programmesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    /**
     * Filter, which programmes to fetch.
     */
    where?: programmesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of programmes to fetch.
     */
    orderBy?: programmesOrderByWithRelationInput | programmesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for programmes.
     */
    cursor?: programmesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` programmes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` programmes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of programmes.
     */
    distinct?: ProgrammesScalarFieldEnum | ProgrammesScalarFieldEnum[]
  }

  /**
   * programmes findMany
   */
  export type programmesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    /**
     * Filter, which programmes to fetch.
     */
    where?: programmesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of programmes to fetch.
     */
    orderBy?: programmesOrderByWithRelationInput | programmesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing programmes.
     */
    cursor?: programmesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` programmes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` programmes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of programmes.
     */
    distinct?: ProgrammesScalarFieldEnum | ProgrammesScalarFieldEnum[]
  }

  /**
   * programmes create
   */
  export type programmesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    /**
     * The data needed to create a programmes.
     */
    data: XOR<programmesCreateInput, programmesUncheckedCreateInput>
  }

  /**
   * programmes createMany
   */
  export type programmesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many programmes.
     */
    data: programmesCreateManyInput | programmesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * programmes createManyAndReturn
   */
  export type programmesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * The data used to create many programmes.
     */
    data: programmesCreateManyInput | programmesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * programmes update
   */
  export type programmesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    /**
     * The data needed to update a programmes.
     */
    data: XOR<programmesUpdateInput, programmesUncheckedUpdateInput>
    /**
     * Choose, which programmes to update.
     */
    where: programmesWhereUniqueInput
  }

  /**
   * programmes updateMany
   */
  export type programmesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update programmes.
     */
    data: XOR<programmesUpdateManyMutationInput, programmesUncheckedUpdateManyInput>
    /**
     * Filter which programmes to update
     */
    where?: programmesWhereInput
    /**
     * Limit how many programmes to update.
     */
    limit?: number
  }

  /**
   * programmes updateManyAndReturn
   */
  export type programmesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * The data used to update programmes.
     */
    data: XOR<programmesUpdateManyMutationInput, programmesUncheckedUpdateManyInput>
    /**
     * Filter which programmes to update
     */
    where?: programmesWhereInput
    /**
     * Limit how many programmes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * programmes upsert
   */
  export type programmesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    /**
     * The filter to search for the programmes to update in case it exists.
     */
    where: programmesWhereUniqueInput
    /**
     * In case the programmes found by the `where` argument doesn't exist, create a new programmes with this data.
     */
    create: XOR<programmesCreateInput, programmesUncheckedCreateInput>
    /**
     * In case the programmes was found with the provided `where` argument, update it with this data.
     */
    update: XOR<programmesUpdateInput, programmesUncheckedUpdateInput>
  }

  /**
   * programmes delete
   */
  export type programmesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    /**
     * Filter which programmes to delete.
     */
    where: programmesWhereUniqueInput
  }

  /**
   * programmes deleteMany
   */
  export type programmesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which programmes to delete
     */
    where?: programmesWhereInput
    /**
     * Limit how many programmes to delete.
     */
    limit?: number
  }

  /**
   * programmes.programme_facilitators
   */
  export type programmes$programme_facilitatorsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    where?: programme_facilitatorsWhereInput
    orderBy?: programme_facilitatorsOrderByWithRelationInput | programme_facilitatorsOrderByWithRelationInput[]
    cursor?: programme_facilitatorsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Programme_facilitatorsScalarFieldEnum | Programme_facilitatorsScalarFieldEnum[]
  }

  /**
   * programmes without action
   */
  export type programmesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
  }


  /**
   * Model provinces
   */

  export type AggregateProvinces = {
    _count: ProvincesCountAggregateOutputType | null
    _avg: ProvincesAvgAggregateOutputType | null
    _sum: ProvincesSumAggregateOutputType | null
    _min: ProvincesMinAggregateOutputType | null
    _max: ProvincesMaxAggregateOutputType | null
  }

  export type ProvincesAvgAggregateOutputType = {
    id: number | null
  }

  export type ProvincesSumAggregateOutputType = {
    id: number | null
  }

  export type ProvincesMinAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type ProvincesMaxAggregateOutputType = {
    id: number | null
    name: string | null
  }

  export type ProvincesCountAggregateOutputType = {
    id: number
    name: number
    _all: number
  }


  export type ProvincesAvgAggregateInputType = {
    id?: true
  }

  export type ProvincesSumAggregateInputType = {
    id?: true
  }

  export type ProvincesMinAggregateInputType = {
    id?: true
    name?: true
  }

  export type ProvincesMaxAggregateInputType = {
    id?: true
    name?: true
  }

  export type ProvincesCountAggregateInputType = {
    id?: true
    name?: true
    _all?: true
  }

  export type ProvincesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which provinces to aggregate.
     */
    where?: provincesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of provinces to fetch.
     */
    orderBy?: provincesOrderByWithRelationInput | provincesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: provincesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` provinces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` provinces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned provinces
    **/
    _count?: true | ProvincesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ProvincesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ProvincesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ProvincesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ProvincesMaxAggregateInputType
  }

  export type GetProvincesAggregateType<T extends ProvincesAggregateArgs> = {
        [P in keyof T & keyof AggregateProvinces]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateProvinces[P]>
      : GetScalarType<T[P], AggregateProvinces[P]>
  }




  export type provincesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: provincesWhereInput
    orderBy?: provincesOrderByWithAggregationInput | provincesOrderByWithAggregationInput[]
    by: ProvincesScalarFieldEnum[] | ProvincesScalarFieldEnum
    having?: provincesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ProvincesCountAggregateInputType | true
    _avg?: ProvincesAvgAggregateInputType
    _sum?: ProvincesSumAggregateInputType
    _min?: ProvincesMinAggregateInputType
    _max?: ProvincesMaxAggregateInputType
  }

  export type ProvincesGroupByOutputType = {
    id: number
    name: string
    _count: ProvincesCountAggregateOutputType | null
    _avg: ProvincesAvgAggregateOutputType | null
    _sum: ProvincesSumAggregateOutputType | null
    _min: ProvincesMinAggregateOutputType | null
    _max: ProvincesMaxAggregateOutputType | null
  }

  type GetProvincesGroupByPayload<T extends provincesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ProvincesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ProvincesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ProvincesGroupByOutputType[P]>
            : GetScalarType<T[P], ProvincesGroupByOutputType[P]>
        }
      >
    >


  export type provincesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    labs?: boolean | provinces$labsArgs<ExtArgs>
    _count?: boolean | ProvincesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["provinces"]>

  export type provincesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["provinces"]>

  export type provincesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
  }, ExtArgs["result"]["provinces"]>

  export type provincesSelectScalar = {
    id?: boolean
    name?: boolean
  }

  export type provincesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name", ExtArgs["result"]["provinces"]>
  export type provincesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    labs?: boolean | provinces$labsArgs<ExtArgs>
    _count?: boolean | ProvincesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type provincesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type provincesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $provincesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "provinces"
    objects: {
      labs: Prisma.$labsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
    }, ExtArgs["result"]["provinces"]>
    composites: {}
  }

  type provincesGetPayload<S extends boolean | null | undefined | provincesDefaultArgs> = $Result.GetResult<Prisma.$provincesPayload, S>

  type provincesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<provincesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ProvincesCountAggregateInputType | true
    }

  export interface provincesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['provinces'], meta: { name: 'provinces' } }
    /**
     * Find zero or one Provinces that matches the filter.
     * @param {provincesFindUniqueArgs} args - Arguments to find a Provinces
     * @example
     * // Get one Provinces
     * const provinces = await prisma.provinces.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends provincesFindUniqueArgs>(args: SelectSubset<T, provincesFindUniqueArgs<ExtArgs>>): Prisma__provincesClient<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Provinces that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {provincesFindUniqueOrThrowArgs} args - Arguments to find a Provinces
     * @example
     * // Get one Provinces
     * const provinces = await prisma.provinces.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends provincesFindUniqueOrThrowArgs>(args: SelectSubset<T, provincesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__provincesClient<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Provinces that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {provincesFindFirstArgs} args - Arguments to find a Provinces
     * @example
     * // Get one Provinces
     * const provinces = await prisma.provinces.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends provincesFindFirstArgs>(args?: SelectSubset<T, provincesFindFirstArgs<ExtArgs>>): Prisma__provincesClient<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Provinces that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {provincesFindFirstOrThrowArgs} args - Arguments to find a Provinces
     * @example
     * // Get one Provinces
     * const provinces = await prisma.provinces.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends provincesFindFirstOrThrowArgs>(args?: SelectSubset<T, provincesFindFirstOrThrowArgs<ExtArgs>>): Prisma__provincesClient<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Provinces that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {provincesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Provinces
     * const provinces = await prisma.provinces.findMany()
     * 
     * // Get first 10 Provinces
     * const provinces = await prisma.provinces.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const provincesWithIdOnly = await prisma.provinces.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends provincesFindManyArgs>(args?: SelectSubset<T, provincesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Provinces.
     * @param {provincesCreateArgs} args - Arguments to create a Provinces.
     * @example
     * // Create one Provinces
     * const Provinces = await prisma.provinces.create({
     *   data: {
     *     // ... data to create a Provinces
     *   }
     * })
     * 
     */
    create<T extends provincesCreateArgs>(args: SelectSubset<T, provincesCreateArgs<ExtArgs>>): Prisma__provincesClient<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Provinces.
     * @param {provincesCreateManyArgs} args - Arguments to create many Provinces.
     * @example
     * // Create many Provinces
     * const provinces = await prisma.provinces.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends provincesCreateManyArgs>(args?: SelectSubset<T, provincesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Provinces and returns the data saved in the database.
     * @param {provincesCreateManyAndReturnArgs} args - Arguments to create many Provinces.
     * @example
     * // Create many Provinces
     * const provinces = await prisma.provinces.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Provinces and only return the `id`
     * const provincesWithIdOnly = await prisma.provinces.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends provincesCreateManyAndReturnArgs>(args?: SelectSubset<T, provincesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Provinces.
     * @param {provincesDeleteArgs} args - Arguments to delete one Provinces.
     * @example
     * // Delete one Provinces
     * const Provinces = await prisma.provinces.delete({
     *   where: {
     *     // ... filter to delete one Provinces
     *   }
     * })
     * 
     */
    delete<T extends provincesDeleteArgs>(args: SelectSubset<T, provincesDeleteArgs<ExtArgs>>): Prisma__provincesClient<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Provinces.
     * @param {provincesUpdateArgs} args - Arguments to update one Provinces.
     * @example
     * // Update one Provinces
     * const provinces = await prisma.provinces.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends provincesUpdateArgs>(args: SelectSubset<T, provincesUpdateArgs<ExtArgs>>): Prisma__provincesClient<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Provinces.
     * @param {provincesDeleteManyArgs} args - Arguments to filter Provinces to delete.
     * @example
     * // Delete a few Provinces
     * const { count } = await prisma.provinces.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends provincesDeleteManyArgs>(args?: SelectSubset<T, provincesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Provinces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {provincesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Provinces
     * const provinces = await prisma.provinces.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends provincesUpdateManyArgs>(args: SelectSubset<T, provincesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Provinces and returns the data updated in the database.
     * @param {provincesUpdateManyAndReturnArgs} args - Arguments to update many Provinces.
     * @example
     * // Update many Provinces
     * const provinces = await prisma.provinces.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Provinces and only return the `id`
     * const provincesWithIdOnly = await prisma.provinces.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends provincesUpdateManyAndReturnArgs>(args: SelectSubset<T, provincesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Provinces.
     * @param {provincesUpsertArgs} args - Arguments to update or create a Provinces.
     * @example
     * // Update or create a Provinces
     * const provinces = await prisma.provinces.upsert({
     *   create: {
     *     // ... data to create a Provinces
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Provinces we want to update
     *   }
     * })
     */
    upsert<T extends provincesUpsertArgs>(args: SelectSubset<T, provincesUpsertArgs<ExtArgs>>): Prisma__provincesClient<$Result.GetResult<Prisma.$provincesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Provinces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {provincesCountArgs} args - Arguments to filter Provinces to count.
     * @example
     * // Count the number of Provinces
     * const count = await prisma.provinces.count({
     *   where: {
     *     // ... the filter for the Provinces we want to count
     *   }
     * })
    **/
    count<T extends provincesCountArgs>(
      args?: Subset<T, provincesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ProvincesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Provinces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProvincesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ProvincesAggregateArgs>(args: Subset<T, ProvincesAggregateArgs>): Prisma.PrismaPromise<GetProvincesAggregateType<T>>

    /**
     * Group by Provinces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {provincesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends provincesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: provincesGroupByArgs['orderBy'] }
        : { orderBy?: provincesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, provincesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProvincesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the provinces model
   */
  readonly fields: provincesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for provinces.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__provincesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    labs<T extends provinces$labsArgs<ExtArgs> = {}>(args?: Subset<T, provinces$labsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the provinces model
   */
  interface provincesFieldRefs {
    readonly id: FieldRef<"provinces", 'Int'>
    readonly name: FieldRef<"provinces", 'String'>
  }
    

  // Custom InputTypes
  /**
   * provinces findUnique
   */
  export type provincesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: provincesInclude<ExtArgs> | null
    /**
     * Filter, which provinces to fetch.
     */
    where: provincesWhereUniqueInput
  }

  /**
   * provinces findUniqueOrThrow
   */
  export type provincesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: provincesInclude<ExtArgs> | null
    /**
     * Filter, which provinces to fetch.
     */
    where: provincesWhereUniqueInput
  }

  /**
   * provinces findFirst
   */
  export type provincesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: provincesInclude<ExtArgs> | null
    /**
     * Filter, which provinces to fetch.
     */
    where?: provincesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of provinces to fetch.
     */
    orderBy?: provincesOrderByWithRelationInput | provincesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for provinces.
     */
    cursor?: provincesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` provinces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` provinces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of provinces.
     */
    distinct?: ProvincesScalarFieldEnum | ProvincesScalarFieldEnum[]
  }

  /**
   * provinces findFirstOrThrow
   */
  export type provincesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: provincesInclude<ExtArgs> | null
    /**
     * Filter, which provinces to fetch.
     */
    where?: provincesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of provinces to fetch.
     */
    orderBy?: provincesOrderByWithRelationInput | provincesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for provinces.
     */
    cursor?: provincesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` provinces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` provinces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of provinces.
     */
    distinct?: ProvincesScalarFieldEnum | ProvincesScalarFieldEnum[]
  }

  /**
   * provinces findMany
   */
  export type provincesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: provincesInclude<ExtArgs> | null
    /**
     * Filter, which provinces to fetch.
     */
    where?: provincesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of provinces to fetch.
     */
    orderBy?: provincesOrderByWithRelationInput | provincesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing provinces.
     */
    cursor?: provincesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` provinces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` provinces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of provinces.
     */
    distinct?: ProvincesScalarFieldEnum | ProvincesScalarFieldEnum[]
  }

  /**
   * provinces create
   */
  export type provincesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: provincesInclude<ExtArgs> | null
    /**
     * The data needed to create a provinces.
     */
    data: XOR<provincesCreateInput, provincesUncheckedCreateInput>
  }

  /**
   * provinces createMany
   */
  export type provincesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many provinces.
     */
    data: provincesCreateManyInput | provincesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * provinces createManyAndReturn
   */
  export type provincesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * The data used to create many provinces.
     */
    data: provincesCreateManyInput | provincesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * provinces update
   */
  export type provincesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: provincesInclude<ExtArgs> | null
    /**
     * The data needed to update a provinces.
     */
    data: XOR<provincesUpdateInput, provincesUncheckedUpdateInput>
    /**
     * Choose, which provinces to update.
     */
    where: provincesWhereUniqueInput
  }

  /**
   * provinces updateMany
   */
  export type provincesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update provinces.
     */
    data: XOR<provincesUpdateManyMutationInput, provincesUncheckedUpdateManyInput>
    /**
     * Filter which provinces to update
     */
    where?: provincesWhereInput
    /**
     * Limit how many provinces to update.
     */
    limit?: number
  }

  /**
   * provinces updateManyAndReturn
   */
  export type provincesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * The data used to update provinces.
     */
    data: XOR<provincesUpdateManyMutationInput, provincesUncheckedUpdateManyInput>
    /**
     * Filter which provinces to update
     */
    where?: provincesWhereInput
    /**
     * Limit how many provinces to update.
     */
    limit?: number
  }

  /**
   * provinces upsert
   */
  export type provincesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: provincesInclude<ExtArgs> | null
    /**
     * The filter to search for the provinces to update in case it exists.
     */
    where: provincesWhereUniqueInput
    /**
     * In case the provinces found by the `where` argument doesn't exist, create a new provinces with this data.
     */
    create: XOR<provincesCreateInput, provincesUncheckedCreateInput>
    /**
     * In case the provinces was found with the provided `where` argument, update it with this data.
     */
    update: XOR<provincesUpdateInput, provincesUncheckedUpdateInput>
  }

  /**
   * provinces delete
   */
  export type provincesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: provincesInclude<ExtArgs> | null
    /**
     * Filter which provinces to delete.
     */
    where: provincesWhereUniqueInput
  }

  /**
   * provinces deleteMany
   */
  export type provincesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which provinces to delete
     */
    where?: provincesWhereInput
    /**
     * Limit how many provinces to delete.
     */
    limit?: number
  }

  /**
   * provinces.labs
   */
  export type provinces$labsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    where?: labsWhereInput
    orderBy?: labsOrderByWithRelationInput | labsOrderByWithRelationInput[]
    cursor?: labsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LabsScalarFieldEnum | LabsScalarFieldEnum[]
  }

  /**
   * provinces without action
   */
  export type provincesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the provinces
     */
    select?: provincesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the provinces
     */
    omit?: provincesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: provincesInclude<ExtArgs> | null
  }


  /**
   * Model users
   */

  export type AggregateUsers = {
    _count: UsersCountAggregateOutputType | null
    _avg: UsersAvgAggregateOutputType | null
    _sum: UsersSumAggregateOutputType | null
    _min: UsersMinAggregateOutputType | null
    _max: UsersMaxAggregateOutputType | null
  }

  export type UsersAvgAggregateOutputType = {
    id: number | null
    assigned_lab_id: number | null
  }

  export type UsersSumAggregateOutputType = {
    id: number | null
    assigned_lab_id: number | null
  }

  export type UsersMinAggregateOutputType = {
    id: number | null
    full_name: string | null
    staff_number: string | null
    email: string | null
    password_hash: string | null
    role: string | null
    assigned_lab_id: number | null
    active: boolean | null
  }

  export type UsersMaxAggregateOutputType = {
    id: number | null
    full_name: string | null
    staff_number: string | null
    email: string | null
    password_hash: string | null
    role: string | null
    assigned_lab_id: number | null
    active: boolean | null
  }

  export type UsersCountAggregateOutputType = {
    id: number
    full_name: number
    staff_number: number
    email: number
    password_hash: number
    role: number
    assigned_lab_id: number
    active: number
    _all: number
  }


  export type UsersAvgAggregateInputType = {
    id?: true
    assigned_lab_id?: true
  }

  export type UsersSumAggregateInputType = {
    id?: true
    assigned_lab_id?: true
  }

  export type UsersMinAggregateInputType = {
    id?: true
    full_name?: true
    staff_number?: true
    email?: true
    password_hash?: true
    role?: true
    assigned_lab_id?: true
    active?: true
  }

  export type UsersMaxAggregateInputType = {
    id?: true
    full_name?: true
    staff_number?: true
    email?: true
    password_hash?: true
    role?: true
    assigned_lab_id?: true
    active?: true
  }

  export type UsersCountAggregateInputType = {
    id?: true
    full_name?: true
    staff_number?: true
    email?: true
    password_hash?: true
    role?: true
    assigned_lab_id?: true
    active?: true
    _all?: true
  }

  export type UsersAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which users to aggregate.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned users
    **/
    _count?: true | UsersCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UsersAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UsersSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UsersMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UsersMaxAggregateInputType
  }

  export type GetUsersAggregateType<T extends UsersAggregateArgs> = {
        [P in keyof T & keyof AggregateUsers]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUsers[P]>
      : GetScalarType<T[P], AggregateUsers[P]>
  }




  export type usersGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: usersWhereInput
    orderBy?: usersOrderByWithAggregationInput | usersOrderByWithAggregationInput[]
    by: UsersScalarFieldEnum[] | UsersScalarFieldEnum
    having?: usersScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UsersCountAggregateInputType | true
    _avg?: UsersAvgAggregateInputType
    _sum?: UsersSumAggregateInputType
    _min?: UsersMinAggregateInputType
    _max?: UsersMaxAggregateInputType
  }

  export type UsersGroupByOutputType = {
    id: number
    full_name: string
    staff_number: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id: number | null
    active: boolean
    _count: UsersCountAggregateOutputType | null
    _avg: UsersAvgAggregateOutputType | null
    _sum: UsersSumAggregateOutputType | null
    _min: UsersMinAggregateOutputType | null
    _max: UsersMaxAggregateOutputType | null
  }

  type GetUsersGroupByPayload<T extends usersGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UsersGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UsersGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UsersGroupByOutputType[P]>
            : GetScalarType<T[P], UsersGroupByOutputType[P]>
        }
      >
    >


  export type usersSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    full_name?: boolean
    staff_number?: boolean
    email?: boolean
    password_hash?: boolean
    role?: boolean
    assigned_lab_id?: boolean
    active?: boolean
    activity_logs?: boolean | users$activity_logsArgs<ExtArgs>
    announcements?: boolean | users$announcementsArgs<ExtArgs>
    assets?: boolean | users$assetsArgs<ExtArgs>
    attendance_audits?: boolean | users$attendance_auditsArgs<ExtArgs>
    attendance_logs?: boolean | users$attendance_logsArgs<ExtArgs>
    enquiries?: boolean | users$enquiriesArgs<ExtArgs>
    programme_facilitators?: boolean | users$programme_facilitatorsArgs<ExtArgs>
    programmes?: boolean | users$programmesArgs<ExtArgs>
    labs?: boolean | users$labsArgs<ExtArgs>
    _count?: boolean | UsersCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["users"]>

  export type usersSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    full_name?: boolean
    staff_number?: boolean
    email?: boolean
    password_hash?: boolean
    role?: boolean
    assigned_lab_id?: boolean
    active?: boolean
    labs?: boolean | users$labsArgs<ExtArgs>
  }, ExtArgs["result"]["users"]>

  export type usersSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    full_name?: boolean
    staff_number?: boolean
    email?: boolean
    password_hash?: boolean
    role?: boolean
    assigned_lab_id?: boolean
    active?: boolean
    labs?: boolean | users$labsArgs<ExtArgs>
  }, ExtArgs["result"]["users"]>

  export type usersSelectScalar = {
    id?: boolean
    full_name?: boolean
    staff_number?: boolean
    email?: boolean
    password_hash?: boolean
    role?: boolean
    assigned_lab_id?: boolean
    active?: boolean
  }

  export type usersOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "full_name" | "staff_number" | "email" | "password_hash" | "role" | "assigned_lab_id" | "active", ExtArgs["result"]["users"]>
  export type usersInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    activity_logs?: boolean | users$activity_logsArgs<ExtArgs>
    announcements?: boolean | users$announcementsArgs<ExtArgs>
    assets?: boolean | users$assetsArgs<ExtArgs>
    attendance_audits?: boolean | users$attendance_auditsArgs<ExtArgs>
    attendance_logs?: boolean | users$attendance_logsArgs<ExtArgs>
    enquiries?: boolean | users$enquiriesArgs<ExtArgs>
    programme_facilitators?: boolean | users$programme_facilitatorsArgs<ExtArgs>
    programmes?: boolean | users$programmesArgs<ExtArgs>
    labs?: boolean | users$labsArgs<ExtArgs>
    _count?: boolean | UsersCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type usersIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    labs?: boolean | users$labsArgs<ExtArgs>
  }
  export type usersIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    labs?: boolean | users$labsArgs<ExtArgs>
  }

  export type $usersPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "users"
    objects: {
      activity_logs: Prisma.$activity_logsPayload<ExtArgs>[]
      announcements: Prisma.$announcementsPayload<ExtArgs>[]
      assets: Prisma.$assetsPayload<ExtArgs>[]
      attendance_audits: Prisma.$attendance_auditsPayload<ExtArgs>[]
      attendance_logs: Prisma.$attendance_logsPayload<ExtArgs>[]
      enquiries: Prisma.$enquiriesPayload<ExtArgs>[]
      programme_facilitators: Prisma.$programme_facilitatorsPayload<ExtArgs>[]
      programmes: Prisma.$programmesPayload<ExtArgs>[]
      labs: Prisma.$labsPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      full_name: string
      staff_number: string | null
      email: string
      password_hash: string
      role: string
      assigned_lab_id: number | null
      active: boolean
    }, ExtArgs["result"]["users"]>
    composites: {}
  }

  type usersGetPayload<S extends boolean | null | undefined | usersDefaultArgs> = $Result.GetResult<Prisma.$usersPayload, S>

  type usersCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<usersFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UsersCountAggregateInputType | true
    }

  export interface usersDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['users'], meta: { name: 'users' } }
    /**
     * Find zero or one Users that matches the filter.
     * @param {usersFindUniqueArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends usersFindUniqueArgs>(args: SelectSubset<T, usersFindUniqueArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Users that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {usersFindUniqueOrThrowArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends usersFindUniqueOrThrowArgs>(args: SelectSubset<T, usersFindUniqueOrThrowArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersFindFirstArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends usersFindFirstArgs>(args?: SelectSubset<T, usersFindFirstArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Users that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersFindFirstOrThrowArgs} args - Arguments to find a Users
     * @example
     * // Get one Users
     * const users = await prisma.users.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends usersFindFirstOrThrowArgs>(args?: SelectSubset<T, usersFindFirstOrThrowArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.users.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.users.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const usersWithIdOnly = await prisma.users.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends usersFindManyArgs>(args?: SelectSubset<T, usersFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Users.
     * @param {usersCreateArgs} args - Arguments to create a Users.
     * @example
     * // Create one Users
     * const Users = await prisma.users.create({
     *   data: {
     *     // ... data to create a Users
     *   }
     * })
     * 
     */
    create<T extends usersCreateArgs>(args: SelectSubset<T, usersCreateArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {usersCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const users = await prisma.users.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends usersCreateManyArgs>(args?: SelectSubset<T, usersCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {usersCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const users = await prisma.users.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const usersWithIdOnly = await prisma.users.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends usersCreateManyAndReturnArgs>(args?: SelectSubset<T, usersCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Users.
     * @param {usersDeleteArgs} args - Arguments to delete one Users.
     * @example
     * // Delete one Users
     * const Users = await prisma.users.delete({
     *   where: {
     *     // ... filter to delete one Users
     *   }
     * })
     * 
     */
    delete<T extends usersDeleteArgs>(args: SelectSubset<T, usersDeleteArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Users.
     * @param {usersUpdateArgs} args - Arguments to update one Users.
     * @example
     * // Update one Users
     * const users = await prisma.users.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends usersUpdateArgs>(args: SelectSubset<T, usersUpdateArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {usersDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.users.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends usersDeleteManyArgs>(args?: SelectSubset<T, usersDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const users = await prisma.users.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends usersUpdateManyArgs>(args: SelectSubset<T, usersUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {usersUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const users = await prisma.users.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const usersWithIdOnly = await prisma.users.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends usersUpdateManyAndReturnArgs>(args: SelectSubset<T, usersUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Users.
     * @param {usersUpsertArgs} args - Arguments to update or create a Users.
     * @example
     * // Update or create a Users
     * const users = await prisma.users.upsert({
     *   create: {
     *     // ... data to create a Users
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Users we want to update
     *   }
     * })
     */
    upsert<T extends usersUpsertArgs>(args: SelectSubset<T, usersUpsertArgs<ExtArgs>>): Prisma__usersClient<$Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.users.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends usersCountArgs>(
      args?: Subset<T, usersCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UsersCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UsersAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UsersAggregateArgs>(args: Subset<T, UsersAggregateArgs>): Prisma.PrismaPromise<GetUsersAggregateType<T>>

    /**
     * Group by Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {usersGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends usersGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: usersGroupByArgs['orderBy'] }
        : { orderBy?: usersGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, usersGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsersGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the users model
   */
  readonly fields: usersFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for users.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__usersClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    activity_logs<T extends users$activity_logsArgs<ExtArgs> = {}>(args?: Subset<T, users$activity_logsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$activity_logsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    announcements<T extends users$announcementsArgs<ExtArgs> = {}>(args?: Subset<T, users$announcementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$announcementsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    assets<T extends users$assetsArgs<ExtArgs> = {}>(args?: Subset<T, users$assetsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$assetsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    attendance_audits<T extends users$attendance_auditsArgs<ExtArgs> = {}>(args?: Subset<T, users$attendance_auditsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$attendance_auditsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    attendance_logs<T extends users$attendance_logsArgs<ExtArgs> = {}>(args?: Subset<T, users$attendance_logsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$attendance_logsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    enquiries<T extends users$enquiriesArgs<ExtArgs> = {}>(args?: Subset<T, users$enquiriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$enquiriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    programme_facilitators<T extends users$programme_facilitatorsArgs<ExtArgs> = {}>(args?: Subset<T, users$programme_facilitatorsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$programme_facilitatorsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    programmes<T extends users$programmesArgs<ExtArgs> = {}>(args?: Subset<T, users$programmesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$programmesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    labs<T extends users$labsArgs<ExtArgs> = {}>(args?: Subset<T, users$labsArgs<ExtArgs>>): Prisma__labsClient<$Result.GetResult<Prisma.$labsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the users model
   */
  interface usersFieldRefs {
    readonly id: FieldRef<"users", 'Int'>
    readonly full_name: FieldRef<"users", 'String'>
    readonly staff_number: FieldRef<"users", 'String'>
    readonly email: FieldRef<"users", 'String'>
    readonly password_hash: FieldRef<"users", 'String'>
    readonly role: FieldRef<"users", 'String'>
    readonly assigned_lab_id: FieldRef<"users", 'Int'>
    readonly active: FieldRef<"users", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * users findUnique
   */
  export type usersFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users findUniqueOrThrow
   */
  export type usersFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users findFirst
   */
  export type usersFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users.
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * users findFirstOrThrow
   */
  export type usersFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for users.
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * users findMany
   */
  export type usersFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter, which users to fetch.
     */
    where?: usersWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of users to fetch.
     */
    orderBy?: usersOrderByWithRelationInput | usersOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing users.
     */
    cursor?: usersWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of users.
     */
    distinct?: UsersScalarFieldEnum | UsersScalarFieldEnum[]
  }

  /**
   * users create
   */
  export type usersCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * The data needed to create a users.
     */
    data: XOR<usersCreateInput, usersUncheckedCreateInput>
  }

  /**
   * users createMany
   */
  export type usersCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many users.
     */
    data: usersCreateManyInput | usersCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * users createManyAndReturn
   */
  export type usersCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * The data used to create many users.
     */
    data: usersCreateManyInput | usersCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * users update
   */
  export type usersUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * The data needed to update a users.
     */
    data: XOR<usersUpdateInput, usersUncheckedUpdateInput>
    /**
     * Choose, which users to update.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users updateMany
   */
  export type usersUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update users.
     */
    data: XOR<usersUpdateManyMutationInput, usersUncheckedUpdateManyInput>
    /**
     * Filter which users to update
     */
    where?: usersWhereInput
    /**
     * Limit how many users to update.
     */
    limit?: number
  }

  /**
   * users updateManyAndReturn
   */
  export type usersUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * The data used to update users.
     */
    data: XOR<usersUpdateManyMutationInput, usersUncheckedUpdateManyInput>
    /**
     * Filter which users to update
     */
    where?: usersWhereInput
    /**
     * Limit how many users to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * users upsert
   */
  export type usersUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * The filter to search for the users to update in case it exists.
     */
    where: usersWhereUniqueInput
    /**
     * In case the users found by the `where` argument doesn't exist, create a new users with this data.
     */
    create: XOR<usersCreateInput, usersUncheckedCreateInput>
    /**
     * In case the users was found with the provided `where` argument, update it with this data.
     */
    update: XOR<usersUpdateInput, usersUncheckedUpdateInput>
  }

  /**
   * users delete
   */
  export type usersDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
    /**
     * Filter which users to delete.
     */
    where: usersWhereUniqueInput
  }

  /**
   * users deleteMany
   */
  export type usersDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which users to delete
     */
    where?: usersWhereInput
    /**
     * Limit how many users to delete.
     */
    limit?: number
  }

  /**
   * users.activity_logs
   */
  export type users$activity_logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the activity_logs
     */
    select?: activity_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the activity_logs
     */
    omit?: activity_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: activity_logsInclude<ExtArgs> | null
    where?: activity_logsWhereInput
    orderBy?: activity_logsOrderByWithRelationInput | activity_logsOrderByWithRelationInput[]
    cursor?: activity_logsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Activity_logsScalarFieldEnum | Activity_logsScalarFieldEnum[]
  }

  /**
   * users.announcements
   */
  export type users$announcementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the announcements
     */
    select?: announcementsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the announcements
     */
    omit?: announcementsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: announcementsInclude<ExtArgs> | null
    where?: announcementsWhereInput
    orderBy?: announcementsOrderByWithRelationInput | announcementsOrderByWithRelationInput[]
    cursor?: announcementsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnnouncementsScalarFieldEnum | AnnouncementsScalarFieldEnum[]
  }

  /**
   * users.assets
   */
  export type users$assetsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the assets
     */
    select?: assetsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the assets
     */
    omit?: assetsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: assetsInclude<ExtArgs> | null
    where?: assetsWhereInput
    orderBy?: assetsOrderByWithRelationInput | assetsOrderByWithRelationInput[]
    cursor?: assetsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AssetsScalarFieldEnum | AssetsScalarFieldEnum[]
  }

  /**
   * users.attendance_audits
   */
  export type users$attendance_auditsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_audits
     */
    select?: attendance_auditsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_audits
     */
    omit?: attendance_auditsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_auditsInclude<ExtArgs> | null
    where?: attendance_auditsWhereInput
    orderBy?: attendance_auditsOrderByWithRelationInput | attendance_auditsOrderByWithRelationInput[]
    cursor?: attendance_auditsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Attendance_auditsScalarFieldEnum | Attendance_auditsScalarFieldEnum[]
  }

  /**
   * users.attendance_logs
   */
  export type users$attendance_logsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the attendance_logs
     */
    select?: attendance_logsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the attendance_logs
     */
    omit?: attendance_logsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: attendance_logsInclude<ExtArgs> | null
    where?: attendance_logsWhereInput
    orderBy?: attendance_logsOrderByWithRelationInput | attendance_logsOrderByWithRelationInput[]
    cursor?: attendance_logsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Attendance_logsScalarFieldEnum | Attendance_logsScalarFieldEnum[]
  }

  /**
   * users.enquiries
   */
  export type users$enquiriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the enquiries
     */
    select?: enquiriesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the enquiries
     */
    omit?: enquiriesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: enquiriesInclude<ExtArgs> | null
    where?: enquiriesWhereInput
    orderBy?: enquiriesOrderByWithRelationInput | enquiriesOrderByWithRelationInput[]
    cursor?: enquiriesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EnquiriesScalarFieldEnum | EnquiriesScalarFieldEnum[]
  }

  /**
   * users.programme_facilitators
   */
  export type users$programme_facilitatorsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programme_facilitators
     */
    select?: programme_facilitatorsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programme_facilitators
     */
    omit?: programme_facilitatorsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programme_facilitatorsInclude<ExtArgs> | null
    where?: programme_facilitatorsWhereInput
    orderBy?: programme_facilitatorsOrderByWithRelationInput | programme_facilitatorsOrderByWithRelationInput[]
    cursor?: programme_facilitatorsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: Programme_facilitatorsScalarFieldEnum | Programme_facilitatorsScalarFieldEnum[]
  }

  /**
   * users.programmes
   */
  export type users$programmesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the programmes
     */
    select?: programmesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the programmes
     */
    omit?: programmesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: programmesInclude<ExtArgs> | null
    where?: programmesWhereInput
    orderBy?: programmesOrderByWithRelationInput | programmesOrderByWithRelationInput[]
    cursor?: programmesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ProgrammesScalarFieldEnum | ProgrammesScalarFieldEnum[]
  }

  /**
   * users.labs
   */
  export type users$labsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the labs
     */
    select?: labsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the labs
     */
    omit?: labsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: labsInclude<ExtArgs> | null
    where?: labsWhereInput
  }

  /**
   * users without action
   */
  export type usersDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the users
     */
    select?: usersSelect<ExtArgs> | null
    /**
     * Omit specific fields from the users
     */
    omit?: usersOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: usersInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const VisitorsScalarFieldEnum: {
    id: 'id',
    visitor_name: 'visitor_name',
    category: 'category',
    purpose: 'purpose',
    visit_date: 'visit_date',
    lab_id: 'lab_id',
    student_number: 'student_number',
    cellphone_number: 'cellphone_number',
    sace_number: 'sace_number',
    id_number_encrypted: 'id_number_encrypted'
  };

  export type VisitorsScalarFieldEnum = (typeof VisitorsScalarFieldEnum)[keyof typeof VisitorsScalarFieldEnum]


  export const Activity_logsScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    actor_name: 'actor_name',
    actor_role: 'actor_role',
    action: 'action',
    entity_type: 'entity_type',
    entity_id: 'entity_id',
    entity_label: 'entity_label',
    timestamp: 'timestamp'
  };

  export type Activity_logsScalarFieldEnum = (typeof Activity_logsScalarFieldEnum)[keyof typeof Activity_logsScalarFieldEnum]


  export const Alembic_versionScalarFieldEnum: {
    version_num: 'version_num'
  };

  export type Alembic_versionScalarFieldEnum = (typeof Alembic_versionScalarFieldEnum)[keyof typeof Alembic_versionScalarFieldEnum]


  export const AnnouncementsScalarFieldEnum: {
    id: 'id',
    title: 'title',
    message: 'message',
    poster_filename: 'poster_filename',
    created_by: 'created_by',
    created_at: 'created_at',
    expiry_date: 'expiry_date'
  };

  export type AnnouncementsScalarFieldEnum = (typeof AnnouncementsScalarFieldEnum)[keyof typeof AnnouncementsScalarFieldEnum]


  export const AssetsScalarFieldEnum: {
    id: 'id',
    asset_name: 'asset_name',
    category: 'category',
    serial_number: 'serial_number',
    status: 'status',
    lab_id: 'lab_id',
    created_by: 'created_by',
    fault_description: 'fault_description'
  };

  export type AssetsScalarFieldEnum = (typeof AssetsScalarFieldEnum)[keyof typeof AssetsScalarFieldEnum]


  export const Attendance_auditsScalarFieldEnum: {
    id: 'id',
    attendance_id: 'attendance_id',
    changed_by: 'changed_by',
    old_values: 'old_values',
    new_values: 'new_values',
    timestamp: 'timestamp'
  };

  export type Attendance_auditsScalarFieldEnum = (typeof Attendance_auditsScalarFieldEnum)[keyof typeof Attendance_auditsScalarFieldEnum]


  export const Attendance_logsScalarFieldEnum: {
    id: 'id',
    user_id: 'user_id',
    lab_id: 'lab_id',
    date: 'date',
    clock_in_time: 'clock_in_time',
    clock_out_time: 'clock_out_time',
    login_latitude: 'login_latitude',
    login_longitude: 'login_longitude',
    logout_latitude: 'logout_latitude',
    logout_longitude: 'logout_longitude',
    early_departure_reason: 'early_departure_reason',
    created_at: 'created_at'
  };

  export type Attendance_logsScalarFieldEnum = (typeof Attendance_logsScalarFieldEnum)[keyof typeof Attendance_logsScalarFieldEnum]


  export const EnquiriesScalarFieldEnum: {
    id: 'id',
    tracking_number: 'tracking_number',
    student_name: 'student_name',
    student_number: 'student_number',
    category: 'category',
    description: 'description',
    status: 'status',
    resolution_note: 'resolution_note',
    lab_id: 'lab_id',
    assigned_to: 'assigned_to',
    escalated: 'escalated',
    created_at: 'created_at',
    escalation_reason: 'escalation_reason',
    not_resolved_reason: 'not_resolved_reason',
    assigned_by: 'assigned_by',
    closed_by: 'closed_by',
    escalated_at: 'escalated_at',
    assigned_at: 'assigned_at',
    in_progress_at: 'in_progress_at',
    resolved_at: 'resolved_at',
    closed_at: 'closed_at'
  };

  export type EnquiriesScalarFieldEnum = (typeof EnquiriesScalarFieldEnum)[keyof typeof EnquiriesScalarFieldEnum]


  export const LabsScalarFieldEnum: {
    id: 'id',
    name: 'name',
    province_id: 'province_id',
    latitude: 'latitude',
    longitude: 'longitude',
    radius_meters: 'radius_meters'
  };

  export type LabsScalarFieldEnum = (typeof LabsScalarFieldEnum)[keyof typeof LabsScalarFieldEnum]


  export const Programme_facilitatorsScalarFieldEnum: {
    programme_id: 'programme_id',
    user_id: 'user_id'
  };

  export type Programme_facilitatorsScalarFieldEnum = (typeof Programme_facilitatorsScalarFieldEnum)[keyof typeof Programme_facilitatorsScalarFieldEnum]


  export const ProgrammesScalarFieldEnum: {
    id: 'id',
    title: 'title',
    objective: 'objective',
    target_audience: 'target_audience',
    attendance_count: 'attendance_count',
    activities_done: 'activities_done',
    date: 'date',
    start_time: 'start_time',
    end_time: 'end_time',
    lab_id: 'lab_id',
    created_by: 'created_by',
    created_at: 'created_at'
  };

  export type ProgrammesScalarFieldEnum = (typeof ProgrammesScalarFieldEnum)[keyof typeof ProgrammesScalarFieldEnum]


  export const ProvincesScalarFieldEnum: {
    id: 'id',
    name: 'name'
  };

  export type ProvincesScalarFieldEnum = (typeof ProvincesScalarFieldEnum)[keyof typeof ProvincesScalarFieldEnum]


  export const UsersScalarFieldEnum: {
    id: 'id',
    full_name: 'full_name',
    staff_number: 'staff_number',
    email: 'email',
    password_hash: 'password_hash',
    role: 'role',
    assigned_lab_id: 'assigned_lab_id',
    active: 'active'
  };

  export type UsersScalarFieldEnum = (typeof UsersScalarFieldEnum)[keyof typeof UsersScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    
  /**
   * Deep Input Types
   */


  export type visitorsWhereInput = {
    AND?: visitorsWhereInput | visitorsWhereInput[]
    OR?: visitorsWhereInput[]
    NOT?: visitorsWhereInput | visitorsWhereInput[]
    id?: IntFilter<"visitors"> | number
    visitor_name?: StringFilter<"visitors"> | string
    category?: StringFilter<"visitors"> | string
    purpose?: StringFilter<"visitors"> | string
    visit_date?: DateTimeFilter<"visitors"> | Date | string
    lab_id?: IntFilter<"visitors"> | number
    student_number?: StringNullableFilter<"visitors"> | string | null
    cellphone_number?: StringNullableFilter<"visitors"> | string | null
    sace_number?: StringNullableFilter<"visitors"> | string | null
    id_number_encrypted?: StringNullableFilter<"visitors"> | string | null
    labs?: XOR<LabsScalarRelationFilter, labsWhereInput>
  }

  export type visitorsOrderByWithRelationInput = {
    id?: SortOrder
    visitor_name?: SortOrder
    category?: SortOrder
    purpose?: SortOrder
    visit_date?: SortOrder
    lab_id?: SortOrder
    student_number?: SortOrderInput | SortOrder
    cellphone_number?: SortOrderInput | SortOrder
    sace_number?: SortOrderInput | SortOrder
    id_number_encrypted?: SortOrderInput | SortOrder
    labs?: labsOrderByWithRelationInput
  }

  export type visitorsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: visitorsWhereInput | visitorsWhereInput[]
    OR?: visitorsWhereInput[]
    NOT?: visitorsWhereInput | visitorsWhereInput[]
    visitor_name?: StringFilter<"visitors"> | string
    category?: StringFilter<"visitors"> | string
    purpose?: StringFilter<"visitors"> | string
    visit_date?: DateTimeFilter<"visitors"> | Date | string
    lab_id?: IntFilter<"visitors"> | number
    student_number?: StringNullableFilter<"visitors"> | string | null
    cellphone_number?: StringNullableFilter<"visitors"> | string | null
    sace_number?: StringNullableFilter<"visitors"> | string | null
    id_number_encrypted?: StringNullableFilter<"visitors"> | string | null
    labs?: XOR<LabsScalarRelationFilter, labsWhereInput>
  }, "id">

  export type visitorsOrderByWithAggregationInput = {
    id?: SortOrder
    visitor_name?: SortOrder
    category?: SortOrder
    purpose?: SortOrder
    visit_date?: SortOrder
    lab_id?: SortOrder
    student_number?: SortOrderInput | SortOrder
    cellphone_number?: SortOrderInput | SortOrder
    sace_number?: SortOrderInput | SortOrder
    id_number_encrypted?: SortOrderInput | SortOrder
    _count?: visitorsCountOrderByAggregateInput
    _avg?: visitorsAvgOrderByAggregateInput
    _max?: visitorsMaxOrderByAggregateInput
    _min?: visitorsMinOrderByAggregateInput
    _sum?: visitorsSumOrderByAggregateInput
  }

  export type visitorsScalarWhereWithAggregatesInput = {
    AND?: visitorsScalarWhereWithAggregatesInput | visitorsScalarWhereWithAggregatesInput[]
    OR?: visitorsScalarWhereWithAggregatesInput[]
    NOT?: visitorsScalarWhereWithAggregatesInput | visitorsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"visitors"> | number
    visitor_name?: StringWithAggregatesFilter<"visitors"> | string
    category?: StringWithAggregatesFilter<"visitors"> | string
    purpose?: StringWithAggregatesFilter<"visitors"> | string
    visit_date?: DateTimeWithAggregatesFilter<"visitors"> | Date | string
    lab_id?: IntWithAggregatesFilter<"visitors"> | number
    student_number?: StringNullableWithAggregatesFilter<"visitors"> | string | null
    cellphone_number?: StringNullableWithAggregatesFilter<"visitors"> | string | null
    sace_number?: StringNullableWithAggregatesFilter<"visitors"> | string | null
    id_number_encrypted?: StringNullableWithAggregatesFilter<"visitors"> | string | null
  }

  export type activity_logsWhereInput = {
    AND?: activity_logsWhereInput | activity_logsWhereInput[]
    OR?: activity_logsWhereInput[]
    NOT?: activity_logsWhereInput | activity_logsWhereInput[]
    id?: IntFilter<"activity_logs"> | number
    user_id?: IntNullableFilter<"activity_logs"> | number | null
    actor_name?: StringFilter<"activity_logs"> | string
    actor_role?: StringFilter<"activity_logs"> | string
    action?: StringFilter<"activity_logs"> | string
    entity_type?: StringFilter<"activity_logs"> | string
    entity_id?: IntNullableFilter<"activity_logs"> | number | null
    entity_label?: StringNullableFilter<"activity_logs"> | string | null
    timestamp?: DateTimeFilter<"activity_logs"> | Date | string
    users?: XOR<UsersNullableScalarRelationFilter, usersWhereInput> | null
  }

  export type activity_logsOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrderInput | SortOrder
    actor_name?: SortOrder
    actor_role?: SortOrder
    action?: SortOrder
    entity_type?: SortOrder
    entity_id?: SortOrderInput | SortOrder
    entity_label?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    users?: usersOrderByWithRelationInput
  }

  export type activity_logsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: activity_logsWhereInput | activity_logsWhereInput[]
    OR?: activity_logsWhereInput[]
    NOT?: activity_logsWhereInput | activity_logsWhereInput[]
    user_id?: IntNullableFilter<"activity_logs"> | number | null
    actor_name?: StringFilter<"activity_logs"> | string
    actor_role?: StringFilter<"activity_logs"> | string
    action?: StringFilter<"activity_logs"> | string
    entity_type?: StringFilter<"activity_logs"> | string
    entity_id?: IntNullableFilter<"activity_logs"> | number | null
    entity_label?: StringNullableFilter<"activity_logs"> | string | null
    timestamp?: DateTimeFilter<"activity_logs"> | Date | string
    users?: XOR<UsersNullableScalarRelationFilter, usersWhereInput> | null
  }, "id">

  export type activity_logsOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrderInput | SortOrder
    actor_name?: SortOrder
    actor_role?: SortOrder
    action?: SortOrder
    entity_type?: SortOrder
    entity_id?: SortOrderInput | SortOrder
    entity_label?: SortOrderInput | SortOrder
    timestamp?: SortOrder
    _count?: activity_logsCountOrderByAggregateInput
    _avg?: activity_logsAvgOrderByAggregateInput
    _max?: activity_logsMaxOrderByAggregateInput
    _min?: activity_logsMinOrderByAggregateInput
    _sum?: activity_logsSumOrderByAggregateInput
  }

  export type activity_logsScalarWhereWithAggregatesInput = {
    AND?: activity_logsScalarWhereWithAggregatesInput | activity_logsScalarWhereWithAggregatesInput[]
    OR?: activity_logsScalarWhereWithAggregatesInput[]
    NOT?: activity_logsScalarWhereWithAggregatesInput | activity_logsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"activity_logs"> | number
    user_id?: IntNullableWithAggregatesFilter<"activity_logs"> | number | null
    actor_name?: StringWithAggregatesFilter<"activity_logs"> | string
    actor_role?: StringWithAggregatesFilter<"activity_logs"> | string
    action?: StringWithAggregatesFilter<"activity_logs"> | string
    entity_type?: StringWithAggregatesFilter<"activity_logs"> | string
    entity_id?: IntNullableWithAggregatesFilter<"activity_logs"> | number | null
    entity_label?: StringNullableWithAggregatesFilter<"activity_logs"> | string | null
    timestamp?: DateTimeWithAggregatesFilter<"activity_logs"> | Date | string
  }

  export type alembic_versionWhereInput = {
    AND?: alembic_versionWhereInput | alembic_versionWhereInput[]
    OR?: alembic_versionWhereInput[]
    NOT?: alembic_versionWhereInput | alembic_versionWhereInput[]
    version_num?: StringFilter<"alembic_version"> | string
  }

  export type alembic_versionOrderByWithRelationInput = {
    version_num?: SortOrder
  }

  export type alembic_versionWhereUniqueInput = Prisma.AtLeast<{
    version_num?: string
    AND?: alembic_versionWhereInput | alembic_versionWhereInput[]
    OR?: alembic_versionWhereInput[]
    NOT?: alembic_versionWhereInput | alembic_versionWhereInput[]
  }, "version_num">

  export type alembic_versionOrderByWithAggregationInput = {
    version_num?: SortOrder
    _count?: alembic_versionCountOrderByAggregateInput
    _max?: alembic_versionMaxOrderByAggregateInput
    _min?: alembic_versionMinOrderByAggregateInput
  }

  export type alembic_versionScalarWhereWithAggregatesInput = {
    AND?: alembic_versionScalarWhereWithAggregatesInput | alembic_versionScalarWhereWithAggregatesInput[]
    OR?: alembic_versionScalarWhereWithAggregatesInput[]
    NOT?: alembic_versionScalarWhereWithAggregatesInput | alembic_versionScalarWhereWithAggregatesInput[]
    version_num?: StringWithAggregatesFilter<"alembic_version"> | string
  }

  export type announcementsWhereInput = {
    AND?: announcementsWhereInput | announcementsWhereInput[]
    OR?: announcementsWhereInput[]
    NOT?: announcementsWhereInput | announcementsWhereInput[]
    id?: IntFilter<"announcements"> | number
    title?: StringFilter<"announcements"> | string
    message?: StringFilter<"announcements"> | string
    poster_filename?: StringNullableFilter<"announcements"> | string | null
    created_by?: IntFilter<"announcements"> | number
    created_at?: DateTimeNullableFilter<"announcements"> | Date | string | null
    expiry_date?: DateTimeFilter<"announcements"> | Date | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }

  export type announcementsOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    poster_filename?: SortOrderInput | SortOrder
    created_by?: SortOrder
    created_at?: SortOrderInput | SortOrder
    expiry_date?: SortOrder
    users?: usersOrderByWithRelationInput
  }

  export type announcementsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: announcementsWhereInput | announcementsWhereInput[]
    OR?: announcementsWhereInput[]
    NOT?: announcementsWhereInput | announcementsWhereInput[]
    title?: StringFilter<"announcements"> | string
    message?: StringFilter<"announcements"> | string
    poster_filename?: StringNullableFilter<"announcements"> | string | null
    created_by?: IntFilter<"announcements"> | number
    created_at?: DateTimeNullableFilter<"announcements"> | Date | string | null
    expiry_date?: DateTimeFilter<"announcements"> | Date | string
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }, "id">

  export type announcementsOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    poster_filename?: SortOrderInput | SortOrder
    created_by?: SortOrder
    created_at?: SortOrderInput | SortOrder
    expiry_date?: SortOrder
    _count?: announcementsCountOrderByAggregateInput
    _avg?: announcementsAvgOrderByAggregateInput
    _max?: announcementsMaxOrderByAggregateInput
    _min?: announcementsMinOrderByAggregateInput
    _sum?: announcementsSumOrderByAggregateInput
  }

  export type announcementsScalarWhereWithAggregatesInput = {
    AND?: announcementsScalarWhereWithAggregatesInput | announcementsScalarWhereWithAggregatesInput[]
    OR?: announcementsScalarWhereWithAggregatesInput[]
    NOT?: announcementsScalarWhereWithAggregatesInput | announcementsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"announcements"> | number
    title?: StringWithAggregatesFilter<"announcements"> | string
    message?: StringWithAggregatesFilter<"announcements"> | string
    poster_filename?: StringNullableWithAggregatesFilter<"announcements"> | string | null
    created_by?: IntWithAggregatesFilter<"announcements"> | number
    created_at?: DateTimeNullableWithAggregatesFilter<"announcements"> | Date | string | null
    expiry_date?: DateTimeWithAggregatesFilter<"announcements"> | Date | string
  }

  export type assetsWhereInput = {
    AND?: assetsWhereInput | assetsWhereInput[]
    OR?: assetsWhereInput[]
    NOT?: assetsWhereInput | assetsWhereInput[]
    id?: IntFilter<"assets"> | number
    asset_name?: StringFilter<"assets"> | string
    category?: StringFilter<"assets"> | string
    serial_number?: StringFilter<"assets"> | string
    status?: StringFilter<"assets"> | string
    lab_id?: IntFilter<"assets"> | number
    created_by?: IntFilter<"assets"> | number
    fault_description?: StringNullableFilter<"assets"> | string | null
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    labs?: XOR<LabsScalarRelationFilter, labsWhereInput>
  }

  export type assetsOrderByWithRelationInput = {
    id?: SortOrder
    asset_name?: SortOrder
    category?: SortOrder
    serial_number?: SortOrder
    status?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
    fault_description?: SortOrderInput | SortOrder
    users?: usersOrderByWithRelationInput
    labs?: labsOrderByWithRelationInput
  }

  export type assetsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    serial_number?: string
    AND?: assetsWhereInput | assetsWhereInput[]
    OR?: assetsWhereInput[]
    NOT?: assetsWhereInput | assetsWhereInput[]
    asset_name?: StringFilter<"assets"> | string
    category?: StringFilter<"assets"> | string
    status?: StringFilter<"assets"> | string
    lab_id?: IntFilter<"assets"> | number
    created_by?: IntFilter<"assets"> | number
    fault_description?: StringNullableFilter<"assets"> | string | null
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    labs?: XOR<LabsScalarRelationFilter, labsWhereInput>
  }, "id" | "serial_number">

  export type assetsOrderByWithAggregationInput = {
    id?: SortOrder
    asset_name?: SortOrder
    category?: SortOrder
    serial_number?: SortOrder
    status?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
    fault_description?: SortOrderInput | SortOrder
    _count?: assetsCountOrderByAggregateInput
    _avg?: assetsAvgOrderByAggregateInput
    _max?: assetsMaxOrderByAggregateInput
    _min?: assetsMinOrderByAggregateInput
    _sum?: assetsSumOrderByAggregateInput
  }

  export type assetsScalarWhereWithAggregatesInput = {
    AND?: assetsScalarWhereWithAggregatesInput | assetsScalarWhereWithAggregatesInput[]
    OR?: assetsScalarWhereWithAggregatesInput[]
    NOT?: assetsScalarWhereWithAggregatesInput | assetsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"assets"> | number
    asset_name?: StringWithAggregatesFilter<"assets"> | string
    category?: StringWithAggregatesFilter<"assets"> | string
    serial_number?: StringWithAggregatesFilter<"assets"> | string
    status?: StringWithAggregatesFilter<"assets"> | string
    lab_id?: IntWithAggregatesFilter<"assets"> | number
    created_by?: IntWithAggregatesFilter<"assets"> | number
    fault_description?: StringNullableWithAggregatesFilter<"assets"> | string | null
  }

  export type attendance_auditsWhereInput = {
    AND?: attendance_auditsWhereInput | attendance_auditsWhereInput[]
    OR?: attendance_auditsWhereInput[]
    NOT?: attendance_auditsWhereInput | attendance_auditsWhereInput[]
    id?: IntFilter<"attendance_audits"> | number
    attendance_id?: IntFilter<"attendance_audits"> | number
    changed_by?: IntFilter<"attendance_audits"> | number
    old_values?: JsonNullableFilter<"attendance_audits">
    new_values?: JsonNullableFilter<"attendance_audits">
    timestamp?: DateTimeNullableFilter<"attendance_audits"> | Date | string | null
    attendance_logs?: XOR<Attendance_logsScalarRelationFilter, attendance_logsWhereInput>
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }

  export type attendance_auditsOrderByWithRelationInput = {
    id?: SortOrder
    attendance_id?: SortOrder
    changed_by?: SortOrder
    old_values?: SortOrderInput | SortOrder
    new_values?: SortOrderInput | SortOrder
    timestamp?: SortOrderInput | SortOrder
    attendance_logs?: attendance_logsOrderByWithRelationInput
    users?: usersOrderByWithRelationInput
  }

  export type attendance_auditsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: attendance_auditsWhereInput | attendance_auditsWhereInput[]
    OR?: attendance_auditsWhereInput[]
    NOT?: attendance_auditsWhereInput | attendance_auditsWhereInput[]
    attendance_id?: IntFilter<"attendance_audits"> | number
    changed_by?: IntFilter<"attendance_audits"> | number
    old_values?: JsonNullableFilter<"attendance_audits">
    new_values?: JsonNullableFilter<"attendance_audits">
    timestamp?: DateTimeNullableFilter<"attendance_audits"> | Date | string | null
    attendance_logs?: XOR<Attendance_logsScalarRelationFilter, attendance_logsWhereInput>
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }, "id">

  export type attendance_auditsOrderByWithAggregationInput = {
    id?: SortOrder
    attendance_id?: SortOrder
    changed_by?: SortOrder
    old_values?: SortOrderInput | SortOrder
    new_values?: SortOrderInput | SortOrder
    timestamp?: SortOrderInput | SortOrder
    _count?: attendance_auditsCountOrderByAggregateInput
    _avg?: attendance_auditsAvgOrderByAggregateInput
    _max?: attendance_auditsMaxOrderByAggregateInput
    _min?: attendance_auditsMinOrderByAggregateInput
    _sum?: attendance_auditsSumOrderByAggregateInput
  }

  export type attendance_auditsScalarWhereWithAggregatesInput = {
    AND?: attendance_auditsScalarWhereWithAggregatesInput | attendance_auditsScalarWhereWithAggregatesInput[]
    OR?: attendance_auditsScalarWhereWithAggregatesInput[]
    NOT?: attendance_auditsScalarWhereWithAggregatesInput | attendance_auditsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"attendance_audits"> | number
    attendance_id?: IntWithAggregatesFilter<"attendance_audits"> | number
    changed_by?: IntWithAggregatesFilter<"attendance_audits"> | number
    old_values?: JsonNullableWithAggregatesFilter<"attendance_audits">
    new_values?: JsonNullableWithAggregatesFilter<"attendance_audits">
    timestamp?: DateTimeNullableWithAggregatesFilter<"attendance_audits"> | Date | string | null
  }

  export type attendance_logsWhereInput = {
    AND?: attendance_logsWhereInput | attendance_logsWhereInput[]
    OR?: attendance_logsWhereInput[]
    NOT?: attendance_logsWhereInput | attendance_logsWhereInput[]
    id?: IntFilter<"attendance_logs"> | number
    user_id?: IntFilter<"attendance_logs"> | number
    lab_id?: IntFilter<"attendance_logs"> | number
    date?: DateTimeFilter<"attendance_logs"> | Date | string
    clock_in_time?: DateTimeNullableFilter<"attendance_logs"> | Date | string | null
    clock_out_time?: DateTimeNullableFilter<"attendance_logs"> | Date | string | null
    login_latitude?: FloatNullableFilter<"attendance_logs"> | number | null
    login_longitude?: FloatNullableFilter<"attendance_logs"> | number | null
    logout_latitude?: FloatNullableFilter<"attendance_logs"> | number | null
    logout_longitude?: FloatNullableFilter<"attendance_logs"> | number | null
    early_departure_reason?: StringNullableFilter<"attendance_logs"> | string | null
    created_at?: DateTimeNullableFilter<"attendance_logs"> | Date | string | null
    attendance_audits?: Attendance_auditsListRelationFilter
    labs?: XOR<LabsScalarRelationFilter, labsWhereInput>
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }

  export type attendance_logsOrderByWithRelationInput = {
    id?: SortOrder
    user_id?: SortOrder
    lab_id?: SortOrder
    date?: SortOrder
    clock_in_time?: SortOrderInput | SortOrder
    clock_out_time?: SortOrderInput | SortOrder
    login_latitude?: SortOrderInput | SortOrder
    login_longitude?: SortOrderInput | SortOrder
    logout_latitude?: SortOrderInput | SortOrder
    logout_longitude?: SortOrderInput | SortOrder
    early_departure_reason?: SortOrderInput | SortOrder
    created_at?: SortOrderInput | SortOrder
    attendance_audits?: attendance_auditsOrderByRelationAggregateInput
    labs?: labsOrderByWithRelationInput
    users?: usersOrderByWithRelationInput
  }

  export type attendance_logsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: attendance_logsWhereInput | attendance_logsWhereInput[]
    OR?: attendance_logsWhereInput[]
    NOT?: attendance_logsWhereInput | attendance_logsWhereInput[]
    user_id?: IntFilter<"attendance_logs"> | number
    lab_id?: IntFilter<"attendance_logs"> | number
    date?: DateTimeFilter<"attendance_logs"> | Date | string
    clock_in_time?: DateTimeNullableFilter<"attendance_logs"> | Date | string | null
    clock_out_time?: DateTimeNullableFilter<"attendance_logs"> | Date | string | null
    login_latitude?: FloatNullableFilter<"attendance_logs"> | number | null
    login_longitude?: FloatNullableFilter<"attendance_logs"> | number | null
    logout_latitude?: FloatNullableFilter<"attendance_logs"> | number | null
    logout_longitude?: FloatNullableFilter<"attendance_logs"> | number | null
    early_departure_reason?: StringNullableFilter<"attendance_logs"> | string | null
    created_at?: DateTimeNullableFilter<"attendance_logs"> | Date | string | null
    attendance_audits?: Attendance_auditsListRelationFilter
    labs?: XOR<LabsScalarRelationFilter, labsWhereInput>
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }, "id">

  export type attendance_logsOrderByWithAggregationInput = {
    id?: SortOrder
    user_id?: SortOrder
    lab_id?: SortOrder
    date?: SortOrder
    clock_in_time?: SortOrderInput | SortOrder
    clock_out_time?: SortOrderInput | SortOrder
    login_latitude?: SortOrderInput | SortOrder
    login_longitude?: SortOrderInput | SortOrder
    logout_latitude?: SortOrderInput | SortOrder
    logout_longitude?: SortOrderInput | SortOrder
    early_departure_reason?: SortOrderInput | SortOrder
    created_at?: SortOrderInput | SortOrder
    _count?: attendance_logsCountOrderByAggregateInput
    _avg?: attendance_logsAvgOrderByAggregateInput
    _max?: attendance_logsMaxOrderByAggregateInput
    _min?: attendance_logsMinOrderByAggregateInput
    _sum?: attendance_logsSumOrderByAggregateInput
  }

  export type attendance_logsScalarWhereWithAggregatesInput = {
    AND?: attendance_logsScalarWhereWithAggregatesInput | attendance_logsScalarWhereWithAggregatesInput[]
    OR?: attendance_logsScalarWhereWithAggregatesInput[]
    NOT?: attendance_logsScalarWhereWithAggregatesInput | attendance_logsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"attendance_logs"> | number
    user_id?: IntWithAggregatesFilter<"attendance_logs"> | number
    lab_id?: IntWithAggregatesFilter<"attendance_logs"> | number
    date?: DateTimeWithAggregatesFilter<"attendance_logs"> | Date | string
    clock_in_time?: DateTimeNullableWithAggregatesFilter<"attendance_logs"> | Date | string | null
    clock_out_time?: DateTimeNullableWithAggregatesFilter<"attendance_logs"> | Date | string | null
    login_latitude?: FloatNullableWithAggregatesFilter<"attendance_logs"> | number | null
    login_longitude?: FloatNullableWithAggregatesFilter<"attendance_logs"> | number | null
    logout_latitude?: FloatNullableWithAggregatesFilter<"attendance_logs"> | number | null
    logout_longitude?: FloatNullableWithAggregatesFilter<"attendance_logs"> | number | null
    early_departure_reason?: StringNullableWithAggregatesFilter<"attendance_logs"> | string | null
    created_at?: DateTimeNullableWithAggregatesFilter<"attendance_logs"> | Date | string | null
  }

  export type enquiriesWhereInput = {
    AND?: enquiriesWhereInput | enquiriesWhereInput[]
    OR?: enquiriesWhereInput[]
    NOT?: enquiriesWhereInput | enquiriesWhereInput[]
    id?: IntFilter<"enquiries"> | number
    tracking_number?: StringFilter<"enquiries"> | string
    student_name?: StringFilter<"enquiries"> | string
    student_number?: StringFilter<"enquiries"> | string
    category?: StringFilter<"enquiries"> | string
    description?: StringFilter<"enquiries"> | string
    status?: StringFilter<"enquiries"> | string
    resolution_note?: StringNullableFilter<"enquiries"> | string | null
    lab_id?: IntFilter<"enquiries"> | number
    assigned_to?: IntNullableFilter<"enquiries"> | number | null
    escalated?: BoolFilter<"enquiries"> | boolean
    created_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    escalation_reason?: StringNullableFilter<"enquiries"> | string | null
    not_resolved_reason?: StringNullableFilter<"enquiries"> | string | null
    assigned_by?: IntNullableFilter<"enquiries"> | number | null
    closed_by?: IntNullableFilter<"enquiries"> | number | null
    escalated_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    assigned_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    in_progress_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    resolved_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    closed_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    users?: XOR<UsersNullableScalarRelationFilter, usersWhereInput> | null
    labs?: XOR<LabsScalarRelationFilter, labsWhereInput>
  }

  export type enquiriesOrderByWithRelationInput = {
    id?: SortOrder
    tracking_number?: SortOrder
    student_name?: SortOrder
    student_number?: SortOrder
    category?: SortOrder
    description?: SortOrder
    status?: SortOrder
    resolution_note?: SortOrderInput | SortOrder
    lab_id?: SortOrder
    assigned_to?: SortOrderInput | SortOrder
    escalated?: SortOrder
    created_at?: SortOrderInput | SortOrder
    escalation_reason?: SortOrderInput | SortOrder
    not_resolved_reason?: SortOrderInput | SortOrder
    assigned_by?: SortOrderInput | SortOrder
    closed_by?: SortOrderInput | SortOrder
    escalated_at?: SortOrderInput | SortOrder
    assigned_at?: SortOrderInput | SortOrder
    in_progress_at?: SortOrderInput | SortOrder
    resolved_at?: SortOrderInput | SortOrder
    closed_at?: SortOrderInput | SortOrder
    users?: usersOrderByWithRelationInput
    labs?: labsOrderByWithRelationInput
  }

  export type enquiriesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    tracking_number?: string
    AND?: enquiriesWhereInput | enquiriesWhereInput[]
    OR?: enquiriesWhereInput[]
    NOT?: enquiriesWhereInput | enquiriesWhereInput[]
    student_name?: StringFilter<"enquiries"> | string
    student_number?: StringFilter<"enquiries"> | string
    category?: StringFilter<"enquiries"> | string
    description?: StringFilter<"enquiries"> | string
    status?: StringFilter<"enquiries"> | string
    resolution_note?: StringNullableFilter<"enquiries"> | string | null
    lab_id?: IntFilter<"enquiries"> | number
    assigned_to?: IntNullableFilter<"enquiries"> | number | null
    escalated?: BoolFilter<"enquiries"> | boolean
    created_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    escalation_reason?: StringNullableFilter<"enquiries"> | string | null
    not_resolved_reason?: StringNullableFilter<"enquiries"> | string | null
    assigned_by?: IntNullableFilter<"enquiries"> | number | null
    closed_by?: IntNullableFilter<"enquiries"> | number | null
    escalated_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    assigned_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    in_progress_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    resolved_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    closed_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    users?: XOR<UsersNullableScalarRelationFilter, usersWhereInput> | null
    labs?: XOR<LabsScalarRelationFilter, labsWhereInput>
  }, "id" | "tracking_number">

  export type enquiriesOrderByWithAggregationInput = {
    id?: SortOrder
    tracking_number?: SortOrder
    student_name?: SortOrder
    student_number?: SortOrder
    category?: SortOrder
    description?: SortOrder
    status?: SortOrder
    resolution_note?: SortOrderInput | SortOrder
    lab_id?: SortOrder
    assigned_to?: SortOrderInput | SortOrder
    escalated?: SortOrder
    created_at?: SortOrderInput | SortOrder
    escalation_reason?: SortOrderInput | SortOrder
    not_resolved_reason?: SortOrderInput | SortOrder
    assigned_by?: SortOrderInput | SortOrder
    closed_by?: SortOrderInput | SortOrder
    escalated_at?: SortOrderInput | SortOrder
    assigned_at?: SortOrderInput | SortOrder
    in_progress_at?: SortOrderInput | SortOrder
    resolved_at?: SortOrderInput | SortOrder
    closed_at?: SortOrderInput | SortOrder
    _count?: enquiriesCountOrderByAggregateInput
    _avg?: enquiriesAvgOrderByAggregateInput
    _max?: enquiriesMaxOrderByAggregateInput
    _min?: enquiriesMinOrderByAggregateInput
    _sum?: enquiriesSumOrderByAggregateInput
  }

  export type enquiriesScalarWhereWithAggregatesInput = {
    AND?: enquiriesScalarWhereWithAggregatesInput | enquiriesScalarWhereWithAggregatesInput[]
    OR?: enquiriesScalarWhereWithAggregatesInput[]
    NOT?: enquiriesScalarWhereWithAggregatesInput | enquiriesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"enquiries"> | number
    tracking_number?: StringWithAggregatesFilter<"enquiries"> | string
    student_name?: StringWithAggregatesFilter<"enquiries"> | string
    student_number?: StringWithAggregatesFilter<"enquiries"> | string
    category?: StringWithAggregatesFilter<"enquiries"> | string
    description?: StringWithAggregatesFilter<"enquiries"> | string
    status?: StringWithAggregatesFilter<"enquiries"> | string
    resolution_note?: StringNullableWithAggregatesFilter<"enquiries"> | string | null
    lab_id?: IntWithAggregatesFilter<"enquiries"> | number
    assigned_to?: IntNullableWithAggregatesFilter<"enquiries"> | number | null
    escalated?: BoolWithAggregatesFilter<"enquiries"> | boolean
    created_at?: DateTimeNullableWithAggregatesFilter<"enquiries"> | Date | string | null
    escalation_reason?: StringNullableWithAggregatesFilter<"enquiries"> | string | null
    not_resolved_reason?: StringNullableWithAggregatesFilter<"enquiries"> | string | null
    assigned_by?: IntNullableWithAggregatesFilter<"enquiries"> | number | null
    closed_by?: IntNullableWithAggregatesFilter<"enquiries"> | number | null
    escalated_at?: DateTimeNullableWithAggregatesFilter<"enquiries"> | Date | string | null
    assigned_at?: DateTimeNullableWithAggregatesFilter<"enquiries"> | Date | string | null
    in_progress_at?: DateTimeNullableWithAggregatesFilter<"enquiries"> | Date | string | null
    resolved_at?: DateTimeNullableWithAggregatesFilter<"enquiries"> | Date | string | null
    closed_at?: DateTimeNullableWithAggregatesFilter<"enquiries"> | Date | string | null
  }

  export type labsWhereInput = {
    AND?: labsWhereInput | labsWhereInput[]
    OR?: labsWhereInput[]
    NOT?: labsWhereInput | labsWhereInput[]
    id?: IntFilter<"labs"> | number
    name?: StringFilter<"labs"> | string
    province_id?: IntFilter<"labs"> | number
    latitude?: FloatFilter<"labs"> | number
    longitude?: FloatFilter<"labs"> | number
    radius_meters?: FloatFilter<"labs"> | number
    assets?: AssetsListRelationFilter
    attendance_logs?: Attendance_logsListRelationFilter
    enquiries?: EnquiriesListRelationFilter
    provinces?: XOR<ProvincesScalarRelationFilter, provincesWhereInput>
    programmes?: ProgrammesListRelationFilter
    users?: UsersListRelationFilter
    visitors?: VisitorsListRelationFilter
  }

  export type labsOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    province_id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    radius_meters?: SortOrder
    assets?: assetsOrderByRelationAggregateInput
    attendance_logs?: attendance_logsOrderByRelationAggregateInput
    enquiries?: enquiriesOrderByRelationAggregateInput
    provinces?: provincesOrderByWithRelationInput
    programmes?: programmesOrderByRelationAggregateInput
    users?: usersOrderByRelationAggregateInput
    visitors?: visitorsOrderByRelationAggregateInput
  }

  export type labsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: labsWhereInput | labsWhereInput[]
    OR?: labsWhereInput[]
    NOT?: labsWhereInput | labsWhereInput[]
    name?: StringFilter<"labs"> | string
    province_id?: IntFilter<"labs"> | number
    latitude?: FloatFilter<"labs"> | number
    longitude?: FloatFilter<"labs"> | number
    radius_meters?: FloatFilter<"labs"> | number
    assets?: AssetsListRelationFilter
    attendance_logs?: Attendance_logsListRelationFilter
    enquiries?: EnquiriesListRelationFilter
    provinces?: XOR<ProvincesScalarRelationFilter, provincesWhereInput>
    programmes?: ProgrammesListRelationFilter
    users?: UsersListRelationFilter
    visitors?: VisitorsListRelationFilter
  }, "id">

  export type labsOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    province_id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    radius_meters?: SortOrder
    _count?: labsCountOrderByAggregateInput
    _avg?: labsAvgOrderByAggregateInput
    _max?: labsMaxOrderByAggregateInput
    _min?: labsMinOrderByAggregateInput
    _sum?: labsSumOrderByAggregateInput
  }

  export type labsScalarWhereWithAggregatesInput = {
    AND?: labsScalarWhereWithAggregatesInput | labsScalarWhereWithAggregatesInput[]
    OR?: labsScalarWhereWithAggregatesInput[]
    NOT?: labsScalarWhereWithAggregatesInput | labsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"labs"> | number
    name?: StringWithAggregatesFilter<"labs"> | string
    province_id?: IntWithAggregatesFilter<"labs"> | number
    latitude?: FloatWithAggregatesFilter<"labs"> | number
    longitude?: FloatWithAggregatesFilter<"labs"> | number
    radius_meters?: FloatWithAggregatesFilter<"labs"> | number
  }

  export type programme_facilitatorsWhereInput = {
    AND?: programme_facilitatorsWhereInput | programme_facilitatorsWhereInput[]
    OR?: programme_facilitatorsWhereInput[]
    NOT?: programme_facilitatorsWhereInput | programme_facilitatorsWhereInput[]
    programme_id?: IntFilter<"programme_facilitators"> | number
    user_id?: IntFilter<"programme_facilitators"> | number
    programmes?: XOR<ProgrammesScalarRelationFilter, programmesWhereInput>
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }

  export type programme_facilitatorsOrderByWithRelationInput = {
    programme_id?: SortOrder
    user_id?: SortOrder
    programmes?: programmesOrderByWithRelationInput
    users?: usersOrderByWithRelationInput
  }

  export type programme_facilitatorsWhereUniqueInput = Prisma.AtLeast<{
    programme_id_user_id?: programme_facilitatorsProgramme_idUser_idCompoundUniqueInput
    AND?: programme_facilitatorsWhereInput | programme_facilitatorsWhereInput[]
    OR?: programme_facilitatorsWhereInput[]
    NOT?: programme_facilitatorsWhereInput | programme_facilitatorsWhereInput[]
    programme_id?: IntFilter<"programme_facilitators"> | number
    user_id?: IntFilter<"programme_facilitators"> | number
    programmes?: XOR<ProgrammesScalarRelationFilter, programmesWhereInput>
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
  }, "programme_id_user_id">

  export type programme_facilitatorsOrderByWithAggregationInput = {
    programme_id?: SortOrder
    user_id?: SortOrder
    _count?: programme_facilitatorsCountOrderByAggregateInput
    _avg?: programme_facilitatorsAvgOrderByAggregateInput
    _max?: programme_facilitatorsMaxOrderByAggregateInput
    _min?: programme_facilitatorsMinOrderByAggregateInput
    _sum?: programme_facilitatorsSumOrderByAggregateInput
  }

  export type programme_facilitatorsScalarWhereWithAggregatesInput = {
    AND?: programme_facilitatorsScalarWhereWithAggregatesInput | programme_facilitatorsScalarWhereWithAggregatesInput[]
    OR?: programme_facilitatorsScalarWhereWithAggregatesInput[]
    NOT?: programme_facilitatorsScalarWhereWithAggregatesInput | programme_facilitatorsScalarWhereWithAggregatesInput[]
    programme_id?: IntWithAggregatesFilter<"programme_facilitators"> | number
    user_id?: IntWithAggregatesFilter<"programme_facilitators"> | number
  }

  export type programmesWhereInput = {
    AND?: programmesWhereInput | programmesWhereInput[]
    OR?: programmesWhereInput[]
    NOT?: programmesWhereInput | programmesWhereInput[]
    id?: IntFilter<"programmes"> | number
    title?: StringFilter<"programmes"> | string
    objective?: StringFilter<"programmes"> | string
    target_audience?: StringFilter<"programmes"> | string
    attendance_count?: IntFilter<"programmes"> | number
    activities_done?: StringFilter<"programmes"> | string
    date?: DateTimeFilter<"programmes"> | Date | string
    start_time?: DateTimeFilter<"programmes"> | Date | string
    end_time?: DateTimeFilter<"programmes"> | Date | string
    lab_id?: IntFilter<"programmes"> | number
    created_by?: IntFilter<"programmes"> | number
    created_at?: DateTimeNullableFilter<"programmes"> | Date | string | null
    programme_facilitators?: Programme_facilitatorsListRelationFilter
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    labs?: XOR<LabsScalarRelationFilter, labsWhereInput>
  }

  export type programmesOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    objective?: SortOrder
    target_audience?: SortOrder
    attendance_count?: SortOrder
    activities_done?: SortOrder
    date?: SortOrder
    start_time?: SortOrder
    end_time?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrderInput | SortOrder
    programme_facilitators?: programme_facilitatorsOrderByRelationAggregateInput
    users?: usersOrderByWithRelationInput
    labs?: labsOrderByWithRelationInput
  }

  export type programmesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: programmesWhereInput | programmesWhereInput[]
    OR?: programmesWhereInput[]
    NOT?: programmesWhereInput | programmesWhereInput[]
    title?: StringFilter<"programmes"> | string
    objective?: StringFilter<"programmes"> | string
    target_audience?: StringFilter<"programmes"> | string
    attendance_count?: IntFilter<"programmes"> | number
    activities_done?: StringFilter<"programmes"> | string
    date?: DateTimeFilter<"programmes"> | Date | string
    start_time?: DateTimeFilter<"programmes"> | Date | string
    end_time?: DateTimeFilter<"programmes"> | Date | string
    lab_id?: IntFilter<"programmes"> | number
    created_by?: IntFilter<"programmes"> | number
    created_at?: DateTimeNullableFilter<"programmes"> | Date | string | null
    programme_facilitators?: Programme_facilitatorsListRelationFilter
    users?: XOR<UsersScalarRelationFilter, usersWhereInput>
    labs?: XOR<LabsScalarRelationFilter, labsWhereInput>
  }, "id">

  export type programmesOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    objective?: SortOrder
    target_audience?: SortOrder
    attendance_count?: SortOrder
    activities_done?: SortOrder
    date?: SortOrder
    start_time?: SortOrder
    end_time?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrderInput | SortOrder
    _count?: programmesCountOrderByAggregateInput
    _avg?: programmesAvgOrderByAggregateInput
    _max?: programmesMaxOrderByAggregateInput
    _min?: programmesMinOrderByAggregateInput
    _sum?: programmesSumOrderByAggregateInput
  }

  export type programmesScalarWhereWithAggregatesInput = {
    AND?: programmesScalarWhereWithAggregatesInput | programmesScalarWhereWithAggregatesInput[]
    OR?: programmesScalarWhereWithAggregatesInput[]
    NOT?: programmesScalarWhereWithAggregatesInput | programmesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"programmes"> | number
    title?: StringWithAggregatesFilter<"programmes"> | string
    objective?: StringWithAggregatesFilter<"programmes"> | string
    target_audience?: StringWithAggregatesFilter<"programmes"> | string
    attendance_count?: IntWithAggregatesFilter<"programmes"> | number
    activities_done?: StringWithAggregatesFilter<"programmes"> | string
    date?: DateTimeWithAggregatesFilter<"programmes"> | Date | string
    start_time?: DateTimeWithAggregatesFilter<"programmes"> | Date | string
    end_time?: DateTimeWithAggregatesFilter<"programmes"> | Date | string
    lab_id?: IntWithAggregatesFilter<"programmes"> | number
    created_by?: IntWithAggregatesFilter<"programmes"> | number
    created_at?: DateTimeNullableWithAggregatesFilter<"programmes"> | Date | string | null
  }

  export type provincesWhereInput = {
    AND?: provincesWhereInput | provincesWhereInput[]
    OR?: provincesWhereInput[]
    NOT?: provincesWhereInput | provincesWhereInput[]
    id?: IntFilter<"provinces"> | number
    name?: StringFilter<"provinces"> | string
    labs?: LabsListRelationFilter
  }

  export type provincesOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    labs?: labsOrderByRelationAggregateInput
  }

  export type provincesWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: provincesWhereInput | provincesWhereInput[]
    OR?: provincesWhereInput[]
    NOT?: provincesWhereInput | provincesWhereInput[]
    labs?: LabsListRelationFilter
  }, "id" | "name">

  export type provincesOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    _count?: provincesCountOrderByAggregateInput
    _avg?: provincesAvgOrderByAggregateInput
    _max?: provincesMaxOrderByAggregateInput
    _min?: provincesMinOrderByAggregateInput
    _sum?: provincesSumOrderByAggregateInput
  }

  export type provincesScalarWhereWithAggregatesInput = {
    AND?: provincesScalarWhereWithAggregatesInput | provincesScalarWhereWithAggregatesInput[]
    OR?: provincesScalarWhereWithAggregatesInput[]
    NOT?: provincesScalarWhereWithAggregatesInput | provincesScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"provinces"> | number
    name?: StringWithAggregatesFilter<"provinces"> | string
  }

  export type usersWhereInput = {
    AND?: usersWhereInput | usersWhereInput[]
    OR?: usersWhereInput[]
    NOT?: usersWhereInput | usersWhereInput[]
    id?: IntFilter<"users"> | number
    full_name?: StringFilter<"users"> | string
    staff_number?: StringNullableFilter<"users"> | string | null
    email?: StringFilter<"users"> | string
    password_hash?: StringFilter<"users"> | string
    role?: StringFilter<"users"> | string
    assigned_lab_id?: IntNullableFilter<"users"> | number | null
    active?: BoolFilter<"users"> | boolean
    activity_logs?: Activity_logsListRelationFilter
    announcements?: AnnouncementsListRelationFilter
    assets?: AssetsListRelationFilter
    attendance_audits?: Attendance_auditsListRelationFilter
    attendance_logs?: Attendance_logsListRelationFilter
    enquiries?: EnquiriesListRelationFilter
    programme_facilitators?: Programme_facilitatorsListRelationFilter
    programmes?: ProgrammesListRelationFilter
    labs?: XOR<LabsNullableScalarRelationFilter, labsWhereInput> | null
  }

  export type usersOrderByWithRelationInput = {
    id?: SortOrder
    full_name?: SortOrder
    staff_number?: SortOrderInput | SortOrder
    email?: SortOrder
    password_hash?: SortOrder
    role?: SortOrder
    assigned_lab_id?: SortOrderInput | SortOrder
    active?: SortOrder
    activity_logs?: activity_logsOrderByRelationAggregateInput
    announcements?: announcementsOrderByRelationAggregateInput
    assets?: assetsOrderByRelationAggregateInput
    attendance_audits?: attendance_auditsOrderByRelationAggregateInput
    attendance_logs?: attendance_logsOrderByRelationAggregateInput
    enquiries?: enquiriesOrderByRelationAggregateInput
    programme_facilitators?: programme_facilitatorsOrderByRelationAggregateInput
    programmes?: programmesOrderByRelationAggregateInput
    labs?: labsOrderByWithRelationInput
  }

  export type usersWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    email?: string
    AND?: usersWhereInput | usersWhereInput[]
    OR?: usersWhereInput[]
    NOT?: usersWhereInput | usersWhereInput[]
    full_name?: StringFilter<"users"> | string
    staff_number?: StringNullableFilter<"users"> | string | null
    password_hash?: StringFilter<"users"> | string
    role?: StringFilter<"users"> | string
    assigned_lab_id?: IntNullableFilter<"users"> | number | null
    active?: BoolFilter<"users"> | boolean
    activity_logs?: Activity_logsListRelationFilter
    announcements?: AnnouncementsListRelationFilter
    assets?: AssetsListRelationFilter
    attendance_audits?: Attendance_auditsListRelationFilter
    attendance_logs?: Attendance_logsListRelationFilter
    enquiries?: EnquiriesListRelationFilter
    programme_facilitators?: Programme_facilitatorsListRelationFilter
    programmes?: ProgrammesListRelationFilter
    labs?: XOR<LabsNullableScalarRelationFilter, labsWhereInput> | null
  }, "id" | "email">

  export type usersOrderByWithAggregationInput = {
    id?: SortOrder
    full_name?: SortOrder
    staff_number?: SortOrderInput | SortOrder
    email?: SortOrder
    password_hash?: SortOrder
    role?: SortOrder
    assigned_lab_id?: SortOrderInput | SortOrder
    active?: SortOrder
    _count?: usersCountOrderByAggregateInput
    _avg?: usersAvgOrderByAggregateInput
    _max?: usersMaxOrderByAggregateInput
    _min?: usersMinOrderByAggregateInput
    _sum?: usersSumOrderByAggregateInput
  }

  export type usersScalarWhereWithAggregatesInput = {
    AND?: usersScalarWhereWithAggregatesInput | usersScalarWhereWithAggregatesInput[]
    OR?: usersScalarWhereWithAggregatesInput[]
    NOT?: usersScalarWhereWithAggregatesInput | usersScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"users"> | number
    full_name?: StringWithAggregatesFilter<"users"> | string
    staff_number?: StringNullableWithAggregatesFilter<"users"> | string | null
    email?: StringWithAggregatesFilter<"users"> | string
    password_hash?: StringWithAggregatesFilter<"users"> | string
    role?: StringWithAggregatesFilter<"users"> | string
    assigned_lab_id?: IntNullableWithAggregatesFilter<"users"> | number | null
    active?: BoolWithAggregatesFilter<"users"> | boolean
  }

  export type visitorsCreateInput = {
    visitor_name: string
    category: string
    purpose: string
    visit_date: Date | string
    student_number?: string | null
    cellphone_number?: string | null
    sace_number?: string | null
    id_number_encrypted?: string | null
    labs: labsCreateNestedOneWithoutVisitorsInput
  }

  export type visitorsUncheckedCreateInput = {
    id?: number
    visitor_name: string
    category: string
    purpose: string
    visit_date: Date | string
    lab_id: number
    student_number?: string | null
    cellphone_number?: string | null
    sace_number?: string | null
    id_number_encrypted?: string | null
  }

  export type visitorsUpdateInput = {
    visitor_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    visit_date?: DateTimeFieldUpdateOperationsInput | Date | string
    student_number?: NullableStringFieldUpdateOperationsInput | string | null
    cellphone_number?: NullableStringFieldUpdateOperationsInput | string | null
    sace_number?: NullableStringFieldUpdateOperationsInput | string | null
    id_number_encrypted?: NullableStringFieldUpdateOperationsInput | string | null
    labs?: labsUpdateOneRequiredWithoutVisitorsNestedInput
  }

  export type visitorsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    visitor_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    visit_date?: DateTimeFieldUpdateOperationsInput | Date | string
    lab_id?: IntFieldUpdateOperationsInput | number
    student_number?: NullableStringFieldUpdateOperationsInput | string | null
    cellphone_number?: NullableStringFieldUpdateOperationsInput | string | null
    sace_number?: NullableStringFieldUpdateOperationsInput | string | null
    id_number_encrypted?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type visitorsCreateManyInput = {
    id?: number
    visitor_name: string
    category: string
    purpose: string
    visit_date: Date | string
    lab_id: number
    student_number?: string | null
    cellphone_number?: string | null
    sace_number?: string | null
    id_number_encrypted?: string | null
  }

  export type visitorsUpdateManyMutationInput = {
    visitor_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    visit_date?: DateTimeFieldUpdateOperationsInput | Date | string
    student_number?: NullableStringFieldUpdateOperationsInput | string | null
    cellphone_number?: NullableStringFieldUpdateOperationsInput | string | null
    sace_number?: NullableStringFieldUpdateOperationsInput | string | null
    id_number_encrypted?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type visitorsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    visitor_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    visit_date?: DateTimeFieldUpdateOperationsInput | Date | string
    lab_id?: IntFieldUpdateOperationsInput | number
    student_number?: NullableStringFieldUpdateOperationsInput | string | null
    cellphone_number?: NullableStringFieldUpdateOperationsInput | string | null
    sace_number?: NullableStringFieldUpdateOperationsInput | string | null
    id_number_encrypted?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type activity_logsCreateInput = {
    actor_name: string
    actor_role: string
    action: string
    entity_type: string
    entity_id?: number | null
    entity_label?: string | null
    timestamp: Date | string
    users?: usersCreateNestedOneWithoutActivity_logsInput
  }

  export type activity_logsUncheckedCreateInput = {
    id?: number
    user_id?: number | null
    actor_name: string
    actor_role: string
    action: string
    entity_type: string
    entity_id?: number | null
    entity_label?: string | null
    timestamp: Date | string
  }

  export type activity_logsUpdateInput = {
    actor_name?: StringFieldUpdateOperationsInput | string
    actor_role?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entity_type?: StringFieldUpdateOperationsInput | string
    entity_id?: NullableIntFieldUpdateOperationsInput | number | null
    entity_label?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneWithoutActivity_logsNestedInput
  }

  export type activity_logsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: NullableIntFieldUpdateOperationsInput | number | null
    actor_name?: StringFieldUpdateOperationsInput | string
    actor_role?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entity_type?: StringFieldUpdateOperationsInput | string
    entity_id?: NullableIntFieldUpdateOperationsInput | number | null
    entity_label?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type activity_logsCreateManyInput = {
    id?: number
    user_id?: number | null
    actor_name: string
    actor_role: string
    action: string
    entity_type: string
    entity_id?: number | null
    entity_label?: string | null
    timestamp: Date | string
  }

  export type activity_logsUpdateManyMutationInput = {
    actor_name?: StringFieldUpdateOperationsInput | string
    actor_role?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entity_type?: StringFieldUpdateOperationsInput | string
    entity_id?: NullableIntFieldUpdateOperationsInput | number | null
    entity_label?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type activity_logsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: NullableIntFieldUpdateOperationsInput | number | null
    actor_name?: StringFieldUpdateOperationsInput | string
    actor_role?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entity_type?: StringFieldUpdateOperationsInput | string
    entity_id?: NullableIntFieldUpdateOperationsInput | number | null
    entity_label?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type alembic_versionCreateInput = {
    version_num: string
  }

  export type alembic_versionUncheckedCreateInput = {
    version_num: string
  }

  export type alembic_versionUpdateInput = {
    version_num?: StringFieldUpdateOperationsInput | string
  }

  export type alembic_versionUncheckedUpdateInput = {
    version_num?: StringFieldUpdateOperationsInput | string
  }

  export type alembic_versionCreateManyInput = {
    version_num: string
  }

  export type alembic_versionUpdateManyMutationInput = {
    version_num?: StringFieldUpdateOperationsInput | string
  }

  export type alembic_versionUncheckedUpdateManyInput = {
    version_num?: StringFieldUpdateOperationsInput | string
  }

  export type announcementsCreateInput = {
    title: string
    message: string
    poster_filename?: string | null
    created_at?: Date | string | null
    expiry_date: Date | string
    users: usersCreateNestedOneWithoutAnnouncementsInput
  }

  export type announcementsUncheckedCreateInput = {
    id?: number
    title: string
    message: string
    poster_filename?: string | null
    created_by: number
    created_at?: Date | string | null
    expiry_date: Date | string
  }

  export type announcementsUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    poster_filename?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiry_date?: DateTimeFieldUpdateOperationsInput | Date | string
    users?: usersUpdateOneRequiredWithoutAnnouncementsNestedInput
  }

  export type announcementsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    poster_filename?: NullableStringFieldUpdateOperationsInput | string | null
    created_by?: IntFieldUpdateOperationsInput | number
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiry_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type announcementsCreateManyInput = {
    id?: number
    title: string
    message: string
    poster_filename?: string | null
    created_by: number
    created_at?: Date | string | null
    expiry_date: Date | string
  }

  export type announcementsUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    poster_filename?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiry_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type announcementsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    poster_filename?: NullableStringFieldUpdateOperationsInput | string | null
    created_by?: IntFieldUpdateOperationsInput | number
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiry_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type assetsCreateInput = {
    asset_name: string
    category: string
    serial_number: string
    status: string
    fault_description?: string | null
    users: usersCreateNestedOneWithoutAssetsInput
    labs: labsCreateNestedOneWithoutAssetsInput
  }

  export type assetsUncheckedCreateInput = {
    id?: number
    asset_name: string
    category: string
    serial_number: string
    status: string
    lab_id: number
    created_by: number
    fault_description?: string | null
  }

  export type assetsUpdateInput = {
    asset_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    serial_number?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    fault_description?: NullableStringFieldUpdateOperationsInput | string | null
    users?: usersUpdateOneRequiredWithoutAssetsNestedInput
    labs?: labsUpdateOneRequiredWithoutAssetsNestedInput
  }

  export type assetsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    asset_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    serial_number?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    lab_id?: IntFieldUpdateOperationsInput | number
    created_by?: IntFieldUpdateOperationsInput | number
    fault_description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type assetsCreateManyInput = {
    id?: number
    asset_name: string
    category: string
    serial_number: string
    status: string
    lab_id: number
    created_by: number
    fault_description?: string | null
  }

  export type assetsUpdateManyMutationInput = {
    asset_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    serial_number?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    fault_description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type assetsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    asset_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    serial_number?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    lab_id?: IntFieldUpdateOperationsInput | number
    created_by?: IntFieldUpdateOperationsInput | number
    fault_description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type attendance_auditsCreateInput = {
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string | null
    attendance_logs: attendance_logsCreateNestedOneWithoutAttendance_auditsInput
    users: usersCreateNestedOneWithoutAttendance_auditsInput
  }

  export type attendance_auditsUncheckedCreateInput = {
    id?: number
    attendance_id: number
    changed_by: number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string | null
  }

  export type attendance_auditsUpdateInput = {
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attendance_logs?: attendance_logsUpdateOneRequiredWithoutAttendance_auditsNestedInput
    users?: usersUpdateOneRequiredWithoutAttendance_auditsNestedInput
  }

  export type attendance_auditsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    attendance_id?: IntFieldUpdateOperationsInput | number
    changed_by?: IntFieldUpdateOperationsInput | number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type attendance_auditsCreateManyInput = {
    id?: number
    attendance_id: number
    changed_by: number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string | null
  }

  export type attendance_auditsUpdateManyMutationInput = {
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type attendance_auditsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    attendance_id?: IntFieldUpdateOperationsInput | number
    changed_by?: IntFieldUpdateOperationsInput | number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type attendance_logsCreateInput = {
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
    attendance_audits?: attendance_auditsCreateNestedManyWithoutAttendance_logsInput
    labs: labsCreateNestedOneWithoutAttendance_logsInput
    users: usersCreateNestedOneWithoutAttendance_logsInput
  }

  export type attendance_logsUncheckedCreateInput = {
    id?: number
    user_id: number
    lab_id: number
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutAttendance_logsInput
  }

  export type attendance_logsUpdateInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attendance_audits?: attendance_auditsUpdateManyWithoutAttendance_logsNestedInput
    labs?: labsUpdateOneRequiredWithoutAttendance_logsNestedInput
    users?: usersUpdateOneRequiredWithoutAttendance_logsNestedInput
  }

  export type attendance_logsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: IntFieldUpdateOperationsInput | number
    lab_id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutAttendance_logsNestedInput
  }

  export type attendance_logsCreateManyInput = {
    id?: number
    user_id: number
    lab_id: number
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
  }

  export type attendance_logsUpdateManyMutationInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type attendance_logsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: IntFieldUpdateOperationsInput | number
    lab_id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type enquiriesCreateInput = {
    tracking_number: string
    student_name: string
    student_number: string
    category: string
    description: string
    status: string
    resolution_note?: string | null
    escalated: boolean
    created_at?: Date | string | null
    escalation_reason?: string | null
    not_resolved_reason?: string | null
    assigned_by?: number | null
    closed_by?: number | null
    escalated_at?: Date | string | null
    assigned_at?: Date | string | null
    in_progress_at?: Date | string | null
    resolved_at?: Date | string | null
    closed_at?: Date | string | null
    users?: usersCreateNestedOneWithoutEnquiriesInput
    labs: labsCreateNestedOneWithoutEnquiriesInput
  }

  export type enquiriesUncheckedCreateInput = {
    id?: number
    tracking_number: string
    student_name: string
    student_number: string
    category: string
    description: string
    status: string
    resolution_note?: string | null
    lab_id: number
    assigned_to?: number | null
    escalated: boolean
    created_at?: Date | string | null
    escalation_reason?: string | null
    not_resolved_reason?: string | null
    assigned_by?: number | null
    closed_by?: number | null
    escalated_at?: Date | string | null
    assigned_at?: Date | string | null
    in_progress_at?: Date | string | null
    resolved_at?: Date | string | null
    closed_at?: Date | string | null
  }

  export type enquiriesUpdateInput = {
    tracking_number?: StringFieldUpdateOperationsInput | string
    student_name?: StringFieldUpdateOperationsInput | string
    student_number?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    resolution_note?: NullableStringFieldUpdateOperationsInput | string | null
    escalated?: BoolFieldUpdateOperationsInput | boolean
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalation_reason?: NullableStringFieldUpdateOperationsInput | string | null
    not_resolved_reason?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_by?: NullableIntFieldUpdateOperationsInput | number | null
    closed_by?: NullableIntFieldUpdateOperationsInput | number | null
    escalated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assigned_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    in_progress_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    users?: usersUpdateOneWithoutEnquiriesNestedInput
    labs?: labsUpdateOneRequiredWithoutEnquiriesNestedInput
  }

  export type enquiriesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    tracking_number?: StringFieldUpdateOperationsInput | string
    student_name?: StringFieldUpdateOperationsInput | string
    student_number?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    resolution_note?: NullableStringFieldUpdateOperationsInput | string | null
    lab_id?: IntFieldUpdateOperationsInput | number
    assigned_to?: NullableIntFieldUpdateOperationsInput | number | null
    escalated?: BoolFieldUpdateOperationsInput | boolean
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalation_reason?: NullableStringFieldUpdateOperationsInput | string | null
    not_resolved_reason?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_by?: NullableIntFieldUpdateOperationsInput | number | null
    closed_by?: NullableIntFieldUpdateOperationsInput | number | null
    escalated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assigned_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    in_progress_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type enquiriesCreateManyInput = {
    id?: number
    tracking_number: string
    student_name: string
    student_number: string
    category: string
    description: string
    status: string
    resolution_note?: string | null
    lab_id: number
    assigned_to?: number | null
    escalated: boolean
    created_at?: Date | string | null
    escalation_reason?: string | null
    not_resolved_reason?: string | null
    assigned_by?: number | null
    closed_by?: number | null
    escalated_at?: Date | string | null
    assigned_at?: Date | string | null
    in_progress_at?: Date | string | null
    resolved_at?: Date | string | null
    closed_at?: Date | string | null
  }

  export type enquiriesUpdateManyMutationInput = {
    tracking_number?: StringFieldUpdateOperationsInput | string
    student_name?: StringFieldUpdateOperationsInput | string
    student_number?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    resolution_note?: NullableStringFieldUpdateOperationsInput | string | null
    escalated?: BoolFieldUpdateOperationsInput | boolean
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalation_reason?: NullableStringFieldUpdateOperationsInput | string | null
    not_resolved_reason?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_by?: NullableIntFieldUpdateOperationsInput | number | null
    closed_by?: NullableIntFieldUpdateOperationsInput | number | null
    escalated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assigned_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    in_progress_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type enquiriesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    tracking_number?: StringFieldUpdateOperationsInput | string
    student_name?: StringFieldUpdateOperationsInput | string
    student_number?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    resolution_note?: NullableStringFieldUpdateOperationsInput | string | null
    lab_id?: IntFieldUpdateOperationsInput | number
    assigned_to?: NullableIntFieldUpdateOperationsInput | number | null
    escalated?: BoolFieldUpdateOperationsInput | boolean
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalation_reason?: NullableStringFieldUpdateOperationsInput | string | null
    not_resolved_reason?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_by?: NullableIntFieldUpdateOperationsInput | number | null
    closed_by?: NullableIntFieldUpdateOperationsInput | number | null
    escalated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assigned_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    in_progress_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type labsCreateInput = {
    name: string
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesCreateNestedManyWithoutLabsInput
    provinces: provincesCreateNestedOneWithoutLabsInput
    programmes?: programmesCreateNestedManyWithoutLabsInput
    users?: usersCreateNestedManyWithoutLabsInput
    visitors?: visitorsCreateNestedManyWithoutLabsInput
  }

  export type labsUncheckedCreateInput = {
    id?: number
    name: string
    province_id: number
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsUncheckedCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutLabsInput
    programmes?: programmesUncheckedCreateNestedManyWithoutLabsInput
    users?: usersUncheckedCreateNestedManyWithoutLabsInput
    visitors?: visitorsUncheckedCreateNestedManyWithoutLabsInput
  }

  export type labsUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUpdateManyWithoutLabsNestedInput
    provinces?: provincesUpdateOneRequiredWithoutLabsNestedInput
    programmes?: programmesUpdateManyWithoutLabsNestedInput
    users?: usersUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUpdateManyWithoutLabsNestedInput
  }

  export type labsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    province_id?: IntFieldUpdateOperationsInput | number
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUncheckedUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutLabsNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutLabsNestedInput
    users?: usersUncheckedUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUncheckedUpdateManyWithoutLabsNestedInput
  }

  export type labsCreateManyInput = {
    id?: number
    name: string
    province_id: number
    latitude: number
    longitude: number
    radius_meters: number
  }

  export type labsUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
  }

  export type labsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    province_id?: IntFieldUpdateOperationsInput | number
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
  }

  export type programme_facilitatorsCreateInput = {
    programmes: programmesCreateNestedOneWithoutProgramme_facilitatorsInput
    users: usersCreateNestedOneWithoutProgramme_facilitatorsInput
  }

  export type programme_facilitatorsUncheckedCreateInput = {
    programme_id: number
    user_id: number
  }

  export type programme_facilitatorsUpdateInput = {
    programmes?: programmesUpdateOneRequiredWithoutProgramme_facilitatorsNestedInput
    users?: usersUpdateOneRequiredWithoutProgramme_facilitatorsNestedInput
  }

  export type programme_facilitatorsUncheckedUpdateInput = {
    programme_id?: IntFieldUpdateOperationsInput | number
    user_id?: IntFieldUpdateOperationsInput | number
  }

  export type programme_facilitatorsCreateManyInput = {
    programme_id: number
    user_id: number
  }

  export type programme_facilitatorsUpdateManyMutationInput = {

  }

  export type programme_facilitatorsUncheckedUpdateManyInput = {
    programme_id?: IntFieldUpdateOperationsInput | number
    user_id?: IntFieldUpdateOperationsInput | number
  }

  export type programmesCreateInput = {
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    created_at?: Date | string | null
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutProgrammesInput
    users: usersCreateNestedOneWithoutProgrammesInput
    labs: labsCreateNestedOneWithoutProgrammesInput
  }

  export type programmesUncheckedCreateInput = {
    id?: number
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    lab_id: number
    created_by: number
    created_at?: Date | string | null
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutProgrammesInput
  }

  export type programmesUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutProgrammesNestedInput
    users?: usersUpdateOneRequiredWithoutProgrammesNestedInput
    labs?: labsUpdateOneRequiredWithoutProgrammesNestedInput
  }

  export type programmesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    lab_id?: IntFieldUpdateOperationsInput | number
    created_by?: IntFieldUpdateOperationsInput | number
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutProgrammesNestedInput
  }

  export type programmesCreateManyInput = {
    id?: number
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    lab_id: number
    created_by: number
    created_at?: Date | string | null
  }

  export type programmesUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type programmesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    lab_id?: IntFieldUpdateOperationsInput | number
    created_by?: IntFieldUpdateOperationsInput | number
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type provincesCreateInput = {
    name: string
    labs?: labsCreateNestedManyWithoutProvincesInput
  }

  export type provincesUncheckedCreateInput = {
    id?: number
    name: string
    labs?: labsUncheckedCreateNestedManyWithoutProvincesInput
  }

  export type provincesUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    labs?: labsUpdateManyWithoutProvincesNestedInput
  }

  export type provincesUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    labs?: labsUncheckedUpdateManyWithoutProvincesNestedInput
  }

  export type provincesCreateManyInput = {
    id?: number
    name: string
  }

  export type provincesUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type provincesUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type usersCreateInput = {
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    activity_logs?: activity_logsCreateNestedManyWithoutUsersInput
    announcements?: announcementsCreateNestedManyWithoutUsersInput
    assets?: assetsCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutUsersInput
    programmes?: programmesCreateNestedManyWithoutUsersInput
    labs?: labsCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id?: number | null
    active: boolean
    activity_logs?: activity_logsUncheckedCreateNestedManyWithoutUsersInput
    announcements?: announcementsUncheckedCreateNestedManyWithoutUsersInput
    assets?: assetsUncheckedCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutUsersInput
    programmes?: programmesUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersUpdateInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUpdateManyWithoutUsersNestedInput
    assets?: assetsUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutUsersNestedInput
    programmes?: programmesUpdateManyWithoutUsersNestedInput
    labs?: labsUpdateOneWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    assigned_lab_id?: NullableIntFieldUpdateOperationsInput | number | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUncheckedUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUncheckedUpdateManyWithoutUsersNestedInput
    assets?: assetsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutUsersNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type usersCreateManyInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id?: number | null
    active: boolean
  }

  export type usersUpdateManyMutationInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
  }

  export type usersUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    assigned_lab_id?: NullableIntFieldUpdateOperationsInput | number | null
    active?: BoolFieldUpdateOperationsInput | boolean
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type LabsScalarRelationFilter = {
    is?: labsWhereInput
    isNot?: labsWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type visitorsCountOrderByAggregateInput = {
    id?: SortOrder
    visitor_name?: SortOrder
    category?: SortOrder
    purpose?: SortOrder
    visit_date?: SortOrder
    lab_id?: SortOrder
    student_number?: SortOrder
    cellphone_number?: SortOrder
    sace_number?: SortOrder
    id_number_encrypted?: SortOrder
  }

  export type visitorsAvgOrderByAggregateInput = {
    id?: SortOrder
    lab_id?: SortOrder
  }

  export type visitorsMaxOrderByAggregateInput = {
    id?: SortOrder
    visitor_name?: SortOrder
    category?: SortOrder
    purpose?: SortOrder
    visit_date?: SortOrder
    lab_id?: SortOrder
    student_number?: SortOrder
    cellphone_number?: SortOrder
    sace_number?: SortOrder
    id_number_encrypted?: SortOrder
  }

  export type visitorsMinOrderByAggregateInput = {
    id?: SortOrder
    visitor_name?: SortOrder
    category?: SortOrder
    purpose?: SortOrder
    visit_date?: SortOrder
    lab_id?: SortOrder
    student_number?: SortOrder
    cellphone_number?: SortOrder
    sace_number?: SortOrder
    id_number_encrypted?: SortOrder
  }

  export type visitorsSumOrderByAggregateInput = {
    id?: SortOrder
    lab_id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type UsersNullableScalarRelationFilter = {
    is?: usersWhereInput | null
    isNot?: usersWhereInput | null
  }

  export type activity_logsCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    actor_name?: SortOrder
    actor_role?: SortOrder
    action?: SortOrder
    entity_type?: SortOrder
    entity_id?: SortOrder
    entity_label?: SortOrder
    timestamp?: SortOrder
  }

  export type activity_logsAvgOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    entity_id?: SortOrder
  }

  export type activity_logsMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    actor_name?: SortOrder
    actor_role?: SortOrder
    action?: SortOrder
    entity_type?: SortOrder
    entity_id?: SortOrder
    entity_label?: SortOrder
    timestamp?: SortOrder
  }

  export type activity_logsMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    actor_name?: SortOrder
    actor_role?: SortOrder
    action?: SortOrder
    entity_type?: SortOrder
    entity_id?: SortOrder
    entity_label?: SortOrder
    timestamp?: SortOrder
  }

  export type activity_logsSumOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    entity_id?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type alembic_versionCountOrderByAggregateInput = {
    version_num?: SortOrder
  }

  export type alembic_versionMaxOrderByAggregateInput = {
    version_num?: SortOrder
  }

  export type alembic_versionMinOrderByAggregateInput = {
    version_num?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type UsersScalarRelationFilter = {
    is?: usersWhereInput
    isNot?: usersWhereInput
  }

  export type announcementsCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    poster_filename?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
    expiry_date?: SortOrder
  }

  export type announcementsAvgOrderByAggregateInput = {
    id?: SortOrder
    created_by?: SortOrder
  }

  export type announcementsMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    poster_filename?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
    expiry_date?: SortOrder
  }

  export type announcementsMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    message?: SortOrder
    poster_filename?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
    expiry_date?: SortOrder
  }

  export type announcementsSumOrderByAggregateInput = {
    id?: SortOrder
    created_by?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type assetsCountOrderByAggregateInput = {
    id?: SortOrder
    asset_name?: SortOrder
    category?: SortOrder
    serial_number?: SortOrder
    status?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
    fault_description?: SortOrder
  }

  export type assetsAvgOrderByAggregateInput = {
    id?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
  }

  export type assetsMaxOrderByAggregateInput = {
    id?: SortOrder
    asset_name?: SortOrder
    category?: SortOrder
    serial_number?: SortOrder
    status?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
    fault_description?: SortOrder
  }

  export type assetsMinOrderByAggregateInput = {
    id?: SortOrder
    asset_name?: SortOrder
    category?: SortOrder
    serial_number?: SortOrder
    status?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
    fault_description?: SortOrder
  }

  export type assetsSumOrderByAggregateInput = {
    id?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type Attendance_logsScalarRelationFilter = {
    is?: attendance_logsWhereInput
    isNot?: attendance_logsWhereInput
  }

  export type attendance_auditsCountOrderByAggregateInput = {
    id?: SortOrder
    attendance_id?: SortOrder
    changed_by?: SortOrder
    old_values?: SortOrder
    new_values?: SortOrder
    timestamp?: SortOrder
  }

  export type attendance_auditsAvgOrderByAggregateInput = {
    id?: SortOrder
    attendance_id?: SortOrder
    changed_by?: SortOrder
  }

  export type attendance_auditsMaxOrderByAggregateInput = {
    id?: SortOrder
    attendance_id?: SortOrder
    changed_by?: SortOrder
    timestamp?: SortOrder
  }

  export type attendance_auditsMinOrderByAggregateInput = {
    id?: SortOrder
    attendance_id?: SortOrder
    changed_by?: SortOrder
    timestamp?: SortOrder
  }

  export type attendance_auditsSumOrderByAggregateInput = {
    id?: SortOrder
    attendance_id?: SortOrder
    changed_by?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type Attendance_auditsListRelationFilter = {
    every?: attendance_auditsWhereInput
    some?: attendance_auditsWhereInput
    none?: attendance_auditsWhereInput
  }

  export type attendance_auditsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type attendance_logsCountOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    lab_id?: SortOrder
    date?: SortOrder
    clock_in_time?: SortOrder
    clock_out_time?: SortOrder
    login_latitude?: SortOrder
    login_longitude?: SortOrder
    logout_latitude?: SortOrder
    logout_longitude?: SortOrder
    early_departure_reason?: SortOrder
    created_at?: SortOrder
  }

  export type attendance_logsAvgOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    lab_id?: SortOrder
    login_latitude?: SortOrder
    login_longitude?: SortOrder
    logout_latitude?: SortOrder
    logout_longitude?: SortOrder
  }

  export type attendance_logsMaxOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    lab_id?: SortOrder
    date?: SortOrder
    clock_in_time?: SortOrder
    clock_out_time?: SortOrder
    login_latitude?: SortOrder
    login_longitude?: SortOrder
    logout_latitude?: SortOrder
    logout_longitude?: SortOrder
    early_departure_reason?: SortOrder
    created_at?: SortOrder
  }

  export type attendance_logsMinOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    lab_id?: SortOrder
    date?: SortOrder
    clock_in_time?: SortOrder
    clock_out_time?: SortOrder
    login_latitude?: SortOrder
    login_longitude?: SortOrder
    logout_latitude?: SortOrder
    logout_longitude?: SortOrder
    early_departure_reason?: SortOrder
    created_at?: SortOrder
  }

  export type attendance_logsSumOrderByAggregateInput = {
    id?: SortOrder
    user_id?: SortOrder
    lab_id?: SortOrder
    login_latitude?: SortOrder
    login_longitude?: SortOrder
    logout_latitude?: SortOrder
    logout_longitude?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type enquiriesCountOrderByAggregateInput = {
    id?: SortOrder
    tracking_number?: SortOrder
    student_name?: SortOrder
    student_number?: SortOrder
    category?: SortOrder
    description?: SortOrder
    status?: SortOrder
    resolution_note?: SortOrder
    lab_id?: SortOrder
    assigned_to?: SortOrder
    escalated?: SortOrder
    created_at?: SortOrder
    escalation_reason?: SortOrder
    not_resolved_reason?: SortOrder
    assigned_by?: SortOrder
    closed_by?: SortOrder
    escalated_at?: SortOrder
    assigned_at?: SortOrder
    in_progress_at?: SortOrder
    resolved_at?: SortOrder
    closed_at?: SortOrder
  }

  export type enquiriesAvgOrderByAggregateInput = {
    id?: SortOrder
    lab_id?: SortOrder
    assigned_to?: SortOrder
    assigned_by?: SortOrder
    closed_by?: SortOrder
  }

  export type enquiriesMaxOrderByAggregateInput = {
    id?: SortOrder
    tracking_number?: SortOrder
    student_name?: SortOrder
    student_number?: SortOrder
    category?: SortOrder
    description?: SortOrder
    status?: SortOrder
    resolution_note?: SortOrder
    lab_id?: SortOrder
    assigned_to?: SortOrder
    escalated?: SortOrder
    created_at?: SortOrder
    escalation_reason?: SortOrder
    not_resolved_reason?: SortOrder
    assigned_by?: SortOrder
    closed_by?: SortOrder
    escalated_at?: SortOrder
    assigned_at?: SortOrder
    in_progress_at?: SortOrder
    resolved_at?: SortOrder
    closed_at?: SortOrder
  }

  export type enquiriesMinOrderByAggregateInput = {
    id?: SortOrder
    tracking_number?: SortOrder
    student_name?: SortOrder
    student_number?: SortOrder
    category?: SortOrder
    description?: SortOrder
    status?: SortOrder
    resolution_note?: SortOrder
    lab_id?: SortOrder
    assigned_to?: SortOrder
    escalated?: SortOrder
    created_at?: SortOrder
    escalation_reason?: SortOrder
    not_resolved_reason?: SortOrder
    assigned_by?: SortOrder
    closed_by?: SortOrder
    escalated_at?: SortOrder
    assigned_at?: SortOrder
    in_progress_at?: SortOrder
    resolved_at?: SortOrder
    closed_at?: SortOrder
  }

  export type enquiriesSumOrderByAggregateInput = {
    id?: SortOrder
    lab_id?: SortOrder
    assigned_to?: SortOrder
    assigned_by?: SortOrder
    closed_by?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type AssetsListRelationFilter = {
    every?: assetsWhereInput
    some?: assetsWhereInput
    none?: assetsWhereInput
  }

  export type Attendance_logsListRelationFilter = {
    every?: attendance_logsWhereInput
    some?: attendance_logsWhereInput
    none?: attendance_logsWhereInput
  }

  export type EnquiriesListRelationFilter = {
    every?: enquiriesWhereInput
    some?: enquiriesWhereInput
    none?: enquiriesWhereInput
  }

  export type ProvincesScalarRelationFilter = {
    is?: provincesWhereInput
    isNot?: provincesWhereInput
  }

  export type ProgrammesListRelationFilter = {
    every?: programmesWhereInput
    some?: programmesWhereInput
    none?: programmesWhereInput
  }

  export type UsersListRelationFilter = {
    every?: usersWhereInput
    some?: usersWhereInput
    none?: usersWhereInput
  }

  export type VisitorsListRelationFilter = {
    every?: visitorsWhereInput
    some?: visitorsWhereInput
    none?: visitorsWhereInput
  }

  export type assetsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type attendance_logsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type enquiriesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type programmesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type usersOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type visitorsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type labsCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    province_id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    radius_meters?: SortOrder
  }

  export type labsAvgOrderByAggregateInput = {
    id?: SortOrder
    province_id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    radius_meters?: SortOrder
  }

  export type labsMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    province_id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    radius_meters?: SortOrder
  }

  export type labsMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    province_id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    radius_meters?: SortOrder
  }

  export type labsSumOrderByAggregateInput = {
    id?: SortOrder
    province_id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    radius_meters?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ProgrammesScalarRelationFilter = {
    is?: programmesWhereInput
    isNot?: programmesWhereInput
  }

  export type programme_facilitatorsProgramme_idUser_idCompoundUniqueInput = {
    programme_id: number
    user_id: number
  }

  export type programme_facilitatorsCountOrderByAggregateInput = {
    programme_id?: SortOrder
    user_id?: SortOrder
  }

  export type programme_facilitatorsAvgOrderByAggregateInput = {
    programme_id?: SortOrder
    user_id?: SortOrder
  }

  export type programme_facilitatorsMaxOrderByAggregateInput = {
    programme_id?: SortOrder
    user_id?: SortOrder
  }

  export type programme_facilitatorsMinOrderByAggregateInput = {
    programme_id?: SortOrder
    user_id?: SortOrder
  }

  export type programme_facilitatorsSumOrderByAggregateInput = {
    programme_id?: SortOrder
    user_id?: SortOrder
  }

  export type Programme_facilitatorsListRelationFilter = {
    every?: programme_facilitatorsWhereInput
    some?: programme_facilitatorsWhereInput
    none?: programme_facilitatorsWhereInput
  }

  export type programme_facilitatorsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type programmesCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    objective?: SortOrder
    target_audience?: SortOrder
    attendance_count?: SortOrder
    activities_done?: SortOrder
    date?: SortOrder
    start_time?: SortOrder
    end_time?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
  }

  export type programmesAvgOrderByAggregateInput = {
    id?: SortOrder
    attendance_count?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
  }

  export type programmesMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    objective?: SortOrder
    target_audience?: SortOrder
    attendance_count?: SortOrder
    activities_done?: SortOrder
    date?: SortOrder
    start_time?: SortOrder
    end_time?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
  }

  export type programmesMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    objective?: SortOrder
    target_audience?: SortOrder
    attendance_count?: SortOrder
    activities_done?: SortOrder
    date?: SortOrder
    start_time?: SortOrder
    end_time?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
    created_at?: SortOrder
  }

  export type programmesSumOrderByAggregateInput = {
    id?: SortOrder
    attendance_count?: SortOrder
    lab_id?: SortOrder
    created_by?: SortOrder
  }

  export type LabsListRelationFilter = {
    every?: labsWhereInput
    some?: labsWhereInput
    none?: labsWhereInput
  }

  export type labsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type provincesCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type provincesAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type provincesMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type provincesMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
  }

  export type provincesSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type Activity_logsListRelationFilter = {
    every?: activity_logsWhereInput
    some?: activity_logsWhereInput
    none?: activity_logsWhereInput
  }

  export type AnnouncementsListRelationFilter = {
    every?: announcementsWhereInput
    some?: announcementsWhereInput
    none?: announcementsWhereInput
  }

  export type LabsNullableScalarRelationFilter = {
    is?: labsWhereInput | null
    isNot?: labsWhereInput | null
  }

  export type activity_logsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type announcementsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type usersCountOrderByAggregateInput = {
    id?: SortOrder
    full_name?: SortOrder
    staff_number?: SortOrder
    email?: SortOrder
    password_hash?: SortOrder
    role?: SortOrder
    assigned_lab_id?: SortOrder
    active?: SortOrder
  }

  export type usersAvgOrderByAggregateInput = {
    id?: SortOrder
    assigned_lab_id?: SortOrder
  }

  export type usersMaxOrderByAggregateInput = {
    id?: SortOrder
    full_name?: SortOrder
    staff_number?: SortOrder
    email?: SortOrder
    password_hash?: SortOrder
    role?: SortOrder
    assigned_lab_id?: SortOrder
    active?: SortOrder
  }

  export type usersMinOrderByAggregateInput = {
    id?: SortOrder
    full_name?: SortOrder
    staff_number?: SortOrder
    email?: SortOrder
    password_hash?: SortOrder
    role?: SortOrder
    assigned_lab_id?: SortOrder
    active?: SortOrder
  }

  export type usersSumOrderByAggregateInput = {
    id?: SortOrder
    assigned_lab_id?: SortOrder
  }

  export type labsCreateNestedOneWithoutVisitorsInput = {
    create?: XOR<labsCreateWithoutVisitorsInput, labsUncheckedCreateWithoutVisitorsInput>
    connectOrCreate?: labsCreateOrConnectWithoutVisitorsInput
    connect?: labsWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type labsUpdateOneRequiredWithoutVisitorsNestedInput = {
    create?: XOR<labsCreateWithoutVisitorsInput, labsUncheckedCreateWithoutVisitorsInput>
    connectOrCreate?: labsCreateOrConnectWithoutVisitorsInput
    upsert?: labsUpsertWithoutVisitorsInput
    connect?: labsWhereUniqueInput
    update?: XOR<XOR<labsUpdateToOneWithWhereWithoutVisitorsInput, labsUpdateWithoutVisitorsInput>, labsUncheckedUpdateWithoutVisitorsInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type usersCreateNestedOneWithoutActivity_logsInput = {
    create?: XOR<usersCreateWithoutActivity_logsInput, usersUncheckedCreateWithoutActivity_logsInput>
    connectOrCreate?: usersCreateOrConnectWithoutActivity_logsInput
    connect?: usersWhereUniqueInput
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type usersUpdateOneWithoutActivity_logsNestedInput = {
    create?: XOR<usersCreateWithoutActivity_logsInput, usersUncheckedCreateWithoutActivity_logsInput>
    connectOrCreate?: usersCreateOrConnectWithoutActivity_logsInput
    upsert?: usersUpsertWithoutActivity_logsInput
    disconnect?: usersWhereInput | boolean
    delete?: usersWhereInput | boolean
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutActivity_logsInput, usersUpdateWithoutActivity_logsInput>, usersUncheckedUpdateWithoutActivity_logsInput>
  }

  export type usersCreateNestedOneWithoutAnnouncementsInput = {
    create?: XOR<usersCreateWithoutAnnouncementsInput, usersUncheckedCreateWithoutAnnouncementsInput>
    connectOrCreate?: usersCreateOrConnectWithoutAnnouncementsInput
    connect?: usersWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type usersUpdateOneRequiredWithoutAnnouncementsNestedInput = {
    create?: XOR<usersCreateWithoutAnnouncementsInput, usersUncheckedCreateWithoutAnnouncementsInput>
    connectOrCreate?: usersCreateOrConnectWithoutAnnouncementsInput
    upsert?: usersUpsertWithoutAnnouncementsInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutAnnouncementsInput, usersUpdateWithoutAnnouncementsInput>, usersUncheckedUpdateWithoutAnnouncementsInput>
  }

  export type usersCreateNestedOneWithoutAssetsInput = {
    create?: XOR<usersCreateWithoutAssetsInput, usersUncheckedCreateWithoutAssetsInput>
    connectOrCreate?: usersCreateOrConnectWithoutAssetsInput
    connect?: usersWhereUniqueInput
  }

  export type labsCreateNestedOneWithoutAssetsInput = {
    create?: XOR<labsCreateWithoutAssetsInput, labsUncheckedCreateWithoutAssetsInput>
    connectOrCreate?: labsCreateOrConnectWithoutAssetsInput
    connect?: labsWhereUniqueInput
  }

  export type usersUpdateOneRequiredWithoutAssetsNestedInput = {
    create?: XOR<usersCreateWithoutAssetsInput, usersUncheckedCreateWithoutAssetsInput>
    connectOrCreate?: usersCreateOrConnectWithoutAssetsInput
    upsert?: usersUpsertWithoutAssetsInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutAssetsInput, usersUpdateWithoutAssetsInput>, usersUncheckedUpdateWithoutAssetsInput>
  }

  export type labsUpdateOneRequiredWithoutAssetsNestedInput = {
    create?: XOR<labsCreateWithoutAssetsInput, labsUncheckedCreateWithoutAssetsInput>
    connectOrCreate?: labsCreateOrConnectWithoutAssetsInput
    upsert?: labsUpsertWithoutAssetsInput
    connect?: labsWhereUniqueInput
    update?: XOR<XOR<labsUpdateToOneWithWhereWithoutAssetsInput, labsUpdateWithoutAssetsInput>, labsUncheckedUpdateWithoutAssetsInput>
  }

  export type attendance_logsCreateNestedOneWithoutAttendance_auditsInput = {
    create?: XOR<attendance_logsCreateWithoutAttendance_auditsInput, attendance_logsUncheckedCreateWithoutAttendance_auditsInput>
    connectOrCreate?: attendance_logsCreateOrConnectWithoutAttendance_auditsInput
    connect?: attendance_logsWhereUniqueInput
  }

  export type usersCreateNestedOneWithoutAttendance_auditsInput = {
    create?: XOR<usersCreateWithoutAttendance_auditsInput, usersUncheckedCreateWithoutAttendance_auditsInput>
    connectOrCreate?: usersCreateOrConnectWithoutAttendance_auditsInput
    connect?: usersWhereUniqueInput
  }

  export type attendance_logsUpdateOneRequiredWithoutAttendance_auditsNestedInput = {
    create?: XOR<attendance_logsCreateWithoutAttendance_auditsInput, attendance_logsUncheckedCreateWithoutAttendance_auditsInput>
    connectOrCreate?: attendance_logsCreateOrConnectWithoutAttendance_auditsInput
    upsert?: attendance_logsUpsertWithoutAttendance_auditsInput
    connect?: attendance_logsWhereUniqueInput
    update?: XOR<XOR<attendance_logsUpdateToOneWithWhereWithoutAttendance_auditsInput, attendance_logsUpdateWithoutAttendance_auditsInput>, attendance_logsUncheckedUpdateWithoutAttendance_auditsInput>
  }

  export type usersUpdateOneRequiredWithoutAttendance_auditsNestedInput = {
    create?: XOR<usersCreateWithoutAttendance_auditsInput, usersUncheckedCreateWithoutAttendance_auditsInput>
    connectOrCreate?: usersCreateOrConnectWithoutAttendance_auditsInput
    upsert?: usersUpsertWithoutAttendance_auditsInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutAttendance_auditsInput, usersUpdateWithoutAttendance_auditsInput>, usersUncheckedUpdateWithoutAttendance_auditsInput>
  }

  export type attendance_auditsCreateNestedManyWithoutAttendance_logsInput = {
    create?: XOR<attendance_auditsCreateWithoutAttendance_logsInput, attendance_auditsUncheckedCreateWithoutAttendance_logsInput> | attendance_auditsCreateWithoutAttendance_logsInput[] | attendance_auditsUncheckedCreateWithoutAttendance_logsInput[]
    connectOrCreate?: attendance_auditsCreateOrConnectWithoutAttendance_logsInput | attendance_auditsCreateOrConnectWithoutAttendance_logsInput[]
    createMany?: attendance_auditsCreateManyAttendance_logsInputEnvelope
    connect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
  }

  export type labsCreateNestedOneWithoutAttendance_logsInput = {
    create?: XOR<labsCreateWithoutAttendance_logsInput, labsUncheckedCreateWithoutAttendance_logsInput>
    connectOrCreate?: labsCreateOrConnectWithoutAttendance_logsInput
    connect?: labsWhereUniqueInput
  }

  export type usersCreateNestedOneWithoutAttendance_logsInput = {
    create?: XOR<usersCreateWithoutAttendance_logsInput, usersUncheckedCreateWithoutAttendance_logsInput>
    connectOrCreate?: usersCreateOrConnectWithoutAttendance_logsInput
    connect?: usersWhereUniqueInput
  }

  export type attendance_auditsUncheckedCreateNestedManyWithoutAttendance_logsInput = {
    create?: XOR<attendance_auditsCreateWithoutAttendance_logsInput, attendance_auditsUncheckedCreateWithoutAttendance_logsInput> | attendance_auditsCreateWithoutAttendance_logsInput[] | attendance_auditsUncheckedCreateWithoutAttendance_logsInput[]
    connectOrCreate?: attendance_auditsCreateOrConnectWithoutAttendance_logsInput | attendance_auditsCreateOrConnectWithoutAttendance_logsInput[]
    createMany?: attendance_auditsCreateManyAttendance_logsInputEnvelope
    connect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type attendance_auditsUpdateManyWithoutAttendance_logsNestedInput = {
    create?: XOR<attendance_auditsCreateWithoutAttendance_logsInput, attendance_auditsUncheckedCreateWithoutAttendance_logsInput> | attendance_auditsCreateWithoutAttendance_logsInput[] | attendance_auditsUncheckedCreateWithoutAttendance_logsInput[]
    connectOrCreate?: attendance_auditsCreateOrConnectWithoutAttendance_logsInput | attendance_auditsCreateOrConnectWithoutAttendance_logsInput[]
    upsert?: attendance_auditsUpsertWithWhereUniqueWithoutAttendance_logsInput | attendance_auditsUpsertWithWhereUniqueWithoutAttendance_logsInput[]
    createMany?: attendance_auditsCreateManyAttendance_logsInputEnvelope
    set?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    disconnect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    delete?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    connect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    update?: attendance_auditsUpdateWithWhereUniqueWithoutAttendance_logsInput | attendance_auditsUpdateWithWhereUniqueWithoutAttendance_logsInput[]
    updateMany?: attendance_auditsUpdateManyWithWhereWithoutAttendance_logsInput | attendance_auditsUpdateManyWithWhereWithoutAttendance_logsInput[]
    deleteMany?: attendance_auditsScalarWhereInput | attendance_auditsScalarWhereInput[]
  }

  export type labsUpdateOneRequiredWithoutAttendance_logsNestedInput = {
    create?: XOR<labsCreateWithoutAttendance_logsInput, labsUncheckedCreateWithoutAttendance_logsInput>
    connectOrCreate?: labsCreateOrConnectWithoutAttendance_logsInput
    upsert?: labsUpsertWithoutAttendance_logsInput
    connect?: labsWhereUniqueInput
    update?: XOR<XOR<labsUpdateToOneWithWhereWithoutAttendance_logsInput, labsUpdateWithoutAttendance_logsInput>, labsUncheckedUpdateWithoutAttendance_logsInput>
  }

  export type usersUpdateOneRequiredWithoutAttendance_logsNestedInput = {
    create?: XOR<usersCreateWithoutAttendance_logsInput, usersUncheckedCreateWithoutAttendance_logsInput>
    connectOrCreate?: usersCreateOrConnectWithoutAttendance_logsInput
    upsert?: usersUpsertWithoutAttendance_logsInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutAttendance_logsInput, usersUpdateWithoutAttendance_logsInput>, usersUncheckedUpdateWithoutAttendance_logsInput>
  }

  export type attendance_auditsUncheckedUpdateManyWithoutAttendance_logsNestedInput = {
    create?: XOR<attendance_auditsCreateWithoutAttendance_logsInput, attendance_auditsUncheckedCreateWithoutAttendance_logsInput> | attendance_auditsCreateWithoutAttendance_logsInput[] | attendance_auditsUncheckedCreateWithoutAttendance_logsInput[]
    connectOrCreate?: attendance_auditsCreateOrConnectWithoutAttendance_logsInput | attendance_auditsCreateOrConnectWithoutAttendance_logsInput[]
    upsert?: attendance_auditsUpsertWithWhereUniqueWithoutAttendance_logsInput | attendance_auditsUpsertWithWhereUniqueWithoutAttendance_logsInput[]
    createMany?: attendance_auditsCreateManyAttendance_logsInputEnvelope
    set?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    disconnect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    delete?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    connect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    update?: attendance_auditsUpdateWithWhereUniqueWithoutAttendance_logsInput | attendance_auditsUpdateWithWhereUniqueWithoutAttendance_logsInput[]
    updateMany?: attendance_auditsUpdateManyWithWhereWithoutAttendance_logsInput | attendance_auditsUpdateManyWithWhereWithoutAttendance_logsInput[]
    deleteMany?: attendance_auditsScalarWhereInput | attendance_auditsScalarWhereInput[]
  }

  export type usersCreateNestedOneWithoutEnquiriesInput = {
    create?: XOR<usersCreateWithoutEnquiriesInput, usersUncheckedCreateWithoutEnquiriesInput>
    connectOrCreate?: usersCreateOrConnectWithoutEnquiriesInput
    connect?: usersWhereUniqueInput
  }

  export type labsCreateNestedOneWithoutEnquiriesInput = {
    create?: XOR<labsCreateWithoutEnquiriesInput, labsUncheckedCreateWithoutEnquiriesInput>
    connectOrCreate?: labsCreateOrConnectWithoutEnquiriesInput
    connect?: labsWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type usersUpdateOneWithoutEnquiriesNestedInput = {
    create?: XOR<usersCreateWithoutEnquiriesInput, usersUncheckedCreateWithoutEnquiriesInput>
    connectOrCreate?: usersCreateOrConnectWithoutEnquiriesInput
    upsert?: usersUpsertWithoutEnquiriesInput
    disconnect?: usersWhereInput | boolean
    delete?: usersWhereInput | boolean
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutEnquiriesInput, usersUpdateWithoutEnquiriesInput>, usersUncheckedUpdateWithoutEnquiriesInput>
  }

  export type labsUpdateOneRequiredWithoutEnquiriesNestedInput = {
    create?: XOR<labsCreateWithoutEnquiriesInput, labsUncheckedCreateWithoutEnquiriesInput>
    connectOrCreate?: labsCreateOrConnectWithoutEnquiriesInput
    upsert?: labsUpsertWithoutEnquiriesInput
    connect?: labsWhereUniqueInput
    update?: XOR<XOR<labsUpdateToOneWithWhereWithoutEnquiriesInput, labsUpdateWithoutEnquiriesInput>, labsUncheckedUpdateWithoutEnquiriesInput>
  }

  export type assetsCreateNestedManyWithoutLabsInput = {
    create?: XOR<assetsCreateWithoutLabsInput, assetsUncheckedCreateWithoutLabsInput> | assetsCreateWithoutLabsInput[] | assetsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: assetsCreateOrConnectWithoutLabsInput | assetsCreateOrConnectWithoutLabsInput[]
    createMany?: assetsCreateManyLabsInputEnvelope
    connect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
  }

  export type attendance_logsCreateNestedManyWithoutLabsInput = {
    create?: XOR<attendance_logsCreateWithoutLabsInput, attendance_logsUncheckedCreateWithoutLabsInput> | attendance_logsCreateWithoutLabsInput[] | attendance_logsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: attendance_logsCreateOrConnectWithoutLabsInput | attendance_logsCreateOrConnectWithoutLabsInput[]
    createMany?: attendance_logsCreateManyLabsInputEnvelope
    connect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
  }

  export type enquiriesCreateNestedManyWithoutLabsInput = {
    create?: XOR<enquiriesCreateWithoutLabsInput, enquiriesUncheckedCreateWithoutLabsInput> | enquiriesCreateWithoutLabsInput[] | enquiriesUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: enquiriesCreateOrConnectWithoutLabsInput | enquiriesCreateOrConnectWithoutLabsInput[]
    createMany?: enquiriesCreateManyLabsInputEnvelope
    connect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
  }

  export type provincesCreateNestedOneWithoutLabsInput = {
    create?: XOR<provincesCreateWithoutLabsInput, provincesUncheckedCreateWithoutLabsInput>
    connectOrCreate?: provincesCreateOrConnectWithoutLabsInput
    connect?: provincesWhereUniqueInput
  }

  export type programmesCreateNestedManyWithoutLabsInput = {
    create?: XOR<programmesCreateWithoutLabsInput, programmesUncheckedCreateWithoutLabsInput> | programmesCreateWithoutLabsInput[] | programmesUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: programmesCreateOrConnectWithoutLabsInput | programmesCreateOrConnectWithoutLabsInput[]
    createMany?: programmesCreateManyLabsInputEnvelope
    connect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
  }

  export type usersCreateNestedManyWithoutLabsInput = {
    create?: XOR<usersCreateWithoutLabsInput, usersUncheckedCreateWithoutLabsInput> | usersCreateWithoutLabsInput[] | usersUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: usersCreateOrConnectWithoutLabsInput | usersCreateOrConnectWithoutLabsInput[]
    createMany?: usersCreateManyLabsInputEnvelope
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
  }

  export type visitorsCreateNestedManyWithoutLabsInput = {
    create?: XOR<visitorsCreateWithoutLabsInput, visitorsUncheckedCreateWithoutLabsInput> | visitorsCreateWithoutLabsInput[] | visitorsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: visitorsCreateOrConnectWithoutLabsInput | visitorsCreateOrConnectWithoutLabsInput[]
    createMany?: visitorsCreateManyLabsInputEnvelope
    connect?: visitorsWhereUniqueInput | visitorsWhereUniqueInput[]
  }

  export type assetsUncheckedCreateNestedManyWithoutLabsInput = {
    create?: XOR<assetsCreateWithoutLabsInput, assetsUncheckedCreateWithoutLabsInput> | assetsCreateWithoutLabsInput[] | assetsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: assetsCreateOrConnectWithoutLabsInput | assetsCreateOrConnectWithoutLabsInput[]
    createMany?: assetsCreateManyLabsInputEnvelope
    connect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
  }

  export type attendance_logsUncheckedCreateNestedManyWithoutLabsInput = {
    create?: XOR<attendance_logsCreateWithoutLabsInput, attendance_logsUncheckedCreateWithoutLabsInput> | attendance_logsCreateWithoutLabsInput[] | attendance_logsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: attendance_logsCreateOrConnectWithoutLabsInput | attendance_logsCreateOrConnectWithoutLabsInput[]
    createMany?: attendance_logsCreateManyLabsInputEnvelope
    connect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
  }

  export type enquiriesUncheckedCreateNestedManyWithoutLabsInput = {
    create?: XOR<enquiriesCreateWithoutLabsInput, enquiriesUncheckedCreateWithoutLabsInput> | enquiriesCreateWithoutLabsInput[] | enquiriesUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: enquiriesCreateOrConnectWithoutLabsInput | enquiriesCreateOrConnectWithoutLabsInput[]
    createMany?: enquiriesCreateManyLabsInputEnvelope
    connect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
  }

  export type programmesUncheckedCreateNestedManyWithoutLabsInput = {
    create?: XOR<programmesCreateWithoutLabsInput, programmesUncheckedCreateWithoutLabsInput> | programmesCreateWithoutLabsInput[] | programmesUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: programmesCreateOrConnectWithoutLabsInput | programmesCreateOrConnectWithoutLabsInput[]
    createMany?: programmesCreateManyLabsInputEnvelope
    connect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
  }

  export type usersUncheckedCreateNestedManyWithoutLabsInput = {
    create?: XOR<usersCreateWithoutLabsInput, usersUncheckedCreateWithoutLabsInput> | usersCreateWithoutLabsInput[] | usersUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: usersCreateOrConnectWithoutLabsInput | usersCreateOrConnectWithoutLabsInput[]
    createMany?: usersCreateManyLabsInputEnvelope
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
  }

  export type visitorsUncheckedCreateNestedManyWithoutLabsInput = {
    create?: XOR<visitorsCreateWithoutLabsInput, visitorsUncheckedCreateWithoutLabsInput> | visitorsCreateWithoutLabsInput[] | visitorsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: visitorsCreateOrConnectWithoutLabsInput | visitorsCreateOrConnectWithoutLabsInput[]
    createMany?: visitorsCreateManyLabsInputEnvelope
    connect?: visitorsWhereUniqueInput | visitorsWhereUniqueInput[]
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type assetsUpdateManyWithoutLabsNestedInput = {
    create?: XOR<assetsCreateWithoutLabsInput, assetsUncheckedCreateWithoutLabsInput> | assetsCreateWithoutLabsInput[] | assetsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: assetsCreateOrConnectWithoutLabsInput | assetsCreateOrConnectWithoutLabsInput[]
    upsert?: assetsUpsertWithWhereUniqueWithoutLabsInput | assetsUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: assetsCreateManyLabsInputEnvelope
    set?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    disconnect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    delete?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    connect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    update?: assetsUpdateWithWhereUniqueWithoutLabsInput | assetsUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: assetsUpdateManyWithWhereWithoutLabsInput | assetsUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: assetsScalarWhereInput | assetsScalarWhereInput[]
  }

  export type attendance_logsUpdateManyWithoutLabsNestedInput = {
    create?: XOR<attendance_logsCreateWithoutLabsInput, attendance_logsUncheckedCreateWithoutLabsInput> | attendance_logsCreateWithoutLabsInput[] | attendance_logsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: attendance_logsCreateOrConnectWithoutLabsInput | attendance_logsCreateOrConnectWithoutLabsInput[]
    upsert?: attendance_logsUpsertWithWhereUniqueWithoutLabsInput | attendance_logsUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: attendance_logsCreateManyLabsInputEnvelope
    set?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    disconnect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    delete?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    connect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    update?: attendance_logsUpdateWithWhereUniqueWithoutLabsInput | attendance_logsUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: attendance_logsUpdateManyWithWhereWithoutLabsInput | attendance_logsUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: attendance_logsScalarWhereInput | attendance_logsScalarWhereInput[]
  }

  export type enquiriesUpdateManyWithoutLabsNestedInput = {
    create?: XOR<enquiriesCreateWithoutLabsInput, enquiriesUncheckedCreateWithoutLabsInput> | enquiriesCreateWithoutLabsInput[] | enquiriesUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: enquiriesCreateOrConnectWithoutLabsInput | enquiriesCreateOrConnectWithoutLabsInput[]
    upsert?: enquiriesUpsertWithWhereUniqueWithoutLabsInput | enquiriesUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: enquiriesCreateManyLabsInputEnvelope
    set?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    disconnect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    delete?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    connect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    update?: enquiriesUpdateWithWhereUniqueWithoutLabsInput | enquiriesUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: enquiriesUpdateManyWithWhereWithoutLabsInput | enquiriesUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: enquiriesScalarWhereInput | enquiriesScalarWhereInput[]
  }

  export type provincesUpdateOneRequiredWithoutLabsNestedInput = {
    create?: XOR<provincesCreateWithoutLabsInput, provincesUncheckedCreateWithoutLabsInput>
    connectOrCreate?: provincesCreateOrConnectWithoutLabsInput
    upsert?: provincesUpsertWithoutLabsInput
    connect?: provincesWhereUniqueInput
    update?: XOR<XOR<provincesUpdateToOneWithWhereWithoutLabsInput, provincesUpdateWithoutLabsInput>, provincesUncheckedUpdateWithoutLabsInput>
  }

  export type programmesUpdateManyWithoutLabsNestedInput = {
    create?: XOR<programmesCreateWithoutLabsInput, programmesUncheckedCreateWithoutLabsInput> | programmesCreateWithoutLabsInput[] | programmesUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: programmesCreateOrConnectWithoutLabsInput | programmesCreateOrConnectWithoutLabsInput[]
    upsert?: programmesUpsertWithWhereUniqueWithoutLabsInput | programmesUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: programmesCreateManyLabsInputEnvelope
    set?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    disconnect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    delete?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    connect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    update?: programmesUpdateWithWhereUniqueWithoutLabsInput | programmesUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: programmesUpdateManyWithWhereWithoutLabsInput | programmesUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: programmesScalarWhereInput | programmesScalarWhereInput[]
  }

  export type usersUpdateManyWithoutLabsNestedInput = {
    create?: XOR<usersCreateWithoutLabsInput, usersUncheckedCreateWithoutLabsInput> | usersCreateWithoutLabsInput[] | usersUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: usersCreateOrConnectWithoutLabsInput | usersCreateOrConnectWithoutLabsInput[]
    upsert?: usersUpsertWithWhereUniqueWithoutLabsInput | usersUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: usersCreateManyLabsInputEnvelope
    set?: usersWhereUniqueInput | usersWhereUniqueInput[]
    disconnect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    delete?: usersWhereUniqueInput | usersWhereUniqueInput[]
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    update?: usersUpdateWithWhereUniqueWithoutLabsInput | usersUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: usersUpdateManyWithWhereWithoutLabsInput | usersUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: usersScalarWhereInput | usersScalarWhereInput[]
  }

  export type visitorsUpdateManyWithoutLabsNestedInput = {
    create?: XOR<visitorsCreateWithoutLabsInput, visitorsUncheckedCreateWithoutLabsInput> | visitorsCreateWithoutLabsInput[] | visitorsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: visitorsCreateOrConnectWithoutLabsInput | visitorsCreateOrConnectWithoutLabsInput[]
    upsert?: visitorsUpsertWithWhereUniqueWithoutLabsInput | visitorsUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: visitorsCreateManyLabsInputEnvelope
    set?: visitorsWhereUniqueInput | visitorsWhereUniqueInput[]
    disconnect?: visitorsWhereUniqueInput | visitorsWhereUniqueInput[]
    delete?: visitorsWhereUniqueInput | visitorsWhereUniqueInput[]
    connect?: visitorsWhereUniqueInput | visitorsWhereUniqueInput[]
    update?: visitorsUpdateWithWhereUniqueWithoutLabsInput | visitorsUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: visitorsUpdateManyWithWhereWithoutLabsInput | visitorsUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: visitorsScalarWhereInput | visitorsScalarWhereInput[]
  }

  export type assetsUncheckedUpdateManyWithoutLabsNestedInput = {
    create?: XOR<assetsCreateWithoutLabsInput, assetsUncheckedCreateWithoutLabsInput> | assetsCreateWithoutLabsInput[] | assetsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: assetsCreateOrConnectWithoutLabsInput | assetsCreateOrConnectWithoutLabsInput[]
    upsert?: assetsUpsertWithWhereUniqueWithoutLabsInput | assetsUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: assetsCreateManyLabsInputEnvelope
    set?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    disconnect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    delete?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    connect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    update?: assetsUpdateWithWhereUniqueWithoutLabsInput | assetsUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: assetsUpdateManyWithWhereWithoutLabsInput | assetsUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: assetsScalarWhereInput | assetsScalarWhereInput[]
  }

  export type attendance_logsUncheckedUpdateManyWithoutLabsNestedInput = {
    create?: XOR<attendance_logsCreateWithoutLabsInput, attendance_logsUncheckedCreateWithoutLabsInput> | attendance_logsCreateWithoutLabsInput[] | attendance_logsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: attendance_logsCreateOrConnectWithoutLabsInput | attendance_logsCreateOrConnectWithoutLabsInput[]
    upsert?: attendance_logsUpsertWithWhereUniqueWithoutLabsInput | attendance_logsUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: attendance_logsCreateManyLabsInputEnvelope
    set?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    disconnect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    delete?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    connect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    update?: attendance_logsUpdateWithWhereUniqueWithoutLabsInput | attendance_logsUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: attendance_logsUpdateManyWithWhereWithoutLabsInput | attendance_logsUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: attendance_logsScalarWhereInput | attendance_logsScalarWhereInput[]
  }

  export type enquiriesUncheckedUpdateManyWithoutLabsNestedInput = {
    create?: XOR<enquiriesCreateWithoutLabsInput, enquiriesUncheckedCreateWithoutLabsInput> | enquiriesCreateWithoutLabsInput[] | enquiriesUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: enquiriesCreateOrConnectWithoutLabsInput | enquiriesCreateOrConnectWithoutLabsInput[]
    upsert?: enquiriesUpsertWithWhereUniqueWithoutLabsInput | enquiriesUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: enquiriesCreateManyLabsInputEnvelope
    set?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    disconnect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    delete?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    connect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    update?: enquiriesUpdateWithWhereUniqueWithoutLabsInput | enquiriesUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: enquiriesUpdateManyWithWhereWithoutLabsInput | enquiriesUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: enquiriesScalarWhereInput | enquiriesScalarWhereInput[]
  }

  export type programmesUncheckedUpdateManyWithoutLabsNestedInput = {
    create?: XOR<programmesCreateWithoutLabsInput, programmesUncheckedCreateWithoutLabsInput> | programmesCreateWithoutLabsInput[] | programmesUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: programmesCreateOrConnectWithoutLabsInput | programmesCreateOrConnectWithoutLabsInput[]
    upsert?: programmesUpsertWithWhereUniqueWithoutLabsInput | programmesUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: programmesCreateManyLabsInputEnvelope
    set?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    disconnect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    delete?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    connect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    update?: programmesUpdateWithWhereUniqueWithoutLabsInput | programmesUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: programmesUpdateManyWithWhereWithoutLabsInput | programmesUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: programmesScalarWhereInput | programmesScalarWhereInput[]
  }

  export type usersUncheckedUpdateManyWithoutLabsNestedInput = {
    create?: XOR<usersCreateWithoutLabsInput, usersUncheckedCreateWithoutLabsInput> | usersCreateWithoutLabsInput[] | usersUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: usersCreateOrConnectWithoutLabsInput | usersCreateOrConnectWithoutLabsInput[]
    upsert?: usersUpsertWithWhereUniqueWithoutLabsInput | usersUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: usersCreateManyLabsInputEnvelope
    set?: usersWhereUniqueInput | usersWhereUniqueInput[]
    disconnect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    delete?: usersWhereUniqueInput | usersWhereUniqueInput[]
    connect?: usersWhereUniqueInput | usersWhereUniqueInput[]
    update?: usersUpdateWithWhereUniqueWithoutLabsInput | usersUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: usersUpdateManyWithWhereWithoutLabsInput | usersUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: usersScalarWhereInput | usersScalarWhereInput[]
  }

  export type visitorsUncheckedUpdateManyWithoutLabsNestedInput = {
    create?: XOR<visitorsCreateWithoutLabsInput, visitorsUncheckedCreateWithoutLabsInput> | visitorsCreateWithoutLabsInput[] | visitorsUncheckedCreateWithoutLabsInput[]
    connectOrCreate?: visitorsCreateOrConnectWithoutLabsInput | visitorsCreateOrConnectWithoutLabsInput[]
    upsert?: visitorsUpsertWithWhereUniqueWithoutLabsInput | visitorsUpsertWithWhereUniqueWithoutLabsInput[]
    createMany?: visitorsCreateManyLabsInputEnvelope
    set?: visitorsWhereUniqueInput | visitorsWhereUniqueInput[]
    disconnect?: visitorsWhereUniqueInput | visitorsWhereUniqueInput[]
    delete?: visitorsWhereUniqueInput | visitorsWhereUniqueInput[]
    connect?: visitorsWhereUniqueInput | visitorsWhereUniqueInput[]
    update?: visitorsUpdateWithWhereUniqueWithoutLabsInput | visitorsUpdateWithWhereUniqueWithoutLabsInput[]
    updateMany?: visitorsUpdateManyWithWhereWithoutLabsInput | visitorsUpdateManyWithWhereWithoutLabsInput[]
    deleteMany?: visitorsScalarWhereInput | visitorsScalarWhereInput[]
  }

  export type programmesCreateNestedOneWithoutProgramme_facilitatorsInput = {
    create?: XOR<programmesCreateWithoutProgramme_facilitatorsInput, programmesUncheckedCreateWithoutProgramme_facilitatorsInput>
    connectOrCreate?: programmesCreateOrConnectWithoutProgramme_facilitatorsInput
    connect?: programmesWhereUniqueInput
  }

  export type usersCreateNestedOneWithoutProgramme_facilitatorsInput = {
    create?: XOR<usersCreateWithoutProgramme_facilitatorsInput, usersUncheckedCreateWithoutProgramme_facilitatorsInput>
    connectOrCreate?: usersCreateOrConnectWithoutProgramme_facilitatorsInput
    connect?: usersWhereUniqueInput
  }

  export type programmesUpdateOneRequiredWithoutProgramme_facilitatorsNestedInput = {
    create?: XOR<programmesCreateWithoutProgramme_facilitatorsInput, programmesUncheckedCreateWithoutProgramme_facilitatorsInput>
    connectOrCreate?: programmesCreateOrConnectWithoutProgramme_facilitatorsInput
    upsert?: programmesUpsertWithoutProgramme_facilitatorsInput
    connect?: programmesWhereUniqueInput
    update?: XOR<XOR<programmesUpdateToOneWithWhereWithoutProgramme_facilitatorsInput, programmesUpdateWithoutProgramme_facilitatorsInput>, programmesUncheckedUpdateWithoutProgramme_facilitatorsInput>
  }

  export type usersUpdateOneRequiredWithoutProgramme_facilitatorsNestedInput = {
    create?: XOR<usersCreateWithoutProgramme_facilitatorsInput, usersUncheckedCreateWithoutProgramme_facilitatorsInput>
    connectOrCreate?: usersCreateOrConnectWithoutProgramme_facilitatorsInput
    upsert?: usersUpsertWithoutProgramme_facilitatorsInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutProgramme_facilitatorsInput, usersUpdateWithoutProgramme_facilitatorsInput>, usersUncheckedUpdateWithoutProgramme_facilitatorsInput>
  }

  export type programme_facilitatorsCreateNestedManyWithoutProgrammesInput = {
    create?: XOR<programme_facilitatorsCreateWithoutProgrammesInput, programme_facilitatorsUncheckedCreateWithoutProgrammesInput> | programme_facilitatorsCreateWithoutProgrammesInput[] | programme_facilitatorsUncheckedCreateWithoutProgrammesInput[]
    connectOrCreate?: programme_facilitatorsCreateOrConnectWithoutProgrammesInput | programme_facilitatorsCreateOrConnectWithoutProgrammesInput[]
    createMany?: programme_facilitatorsCreateManyProgrammesInputEnvelope
    connect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
  }

  export type usersCreateNestedOneWithoutProgrammesInput = {
    create?: XOR<usersCreateWithoutProgrammesInput, usersUncheckedCreateWithoutProgrammesInput>
    connectOrCreate?: usersCreateOrConnectWithoutProgrammesInput
    connect?: usersWhereUniqueInput
  }

  export type labsCreateNestedOneWithoutProgrammesInput = {
    create?: XOR<labsCreateWithoutProgrammesInput, labsUncheckedCreateWithoutProgrammesInput>
    connectOrCreate?: labsCreateOrConnectWithoutProgrammesInput
    connect?: labsWhereUniqueInput
  }

  export type programme_facilitatorsUncheckedCreateNestedManyWithoutProgrammesInput = {
    create?: XOR<programme_facilitatorsCreateWithoutProgrammesInput, programme_facilitatorsUncheckedCreateWithoutProgrammesInput> | programme_facilitatorsCreateWithoutProgrammesInput[] | programme_facilitatorsUncheckedCreateWithoutProgrammesInput[]
    connectOrCreate?: programme_facilitatorsCreateOrConnectWithoutProgrammesInput | programme_facilitatorsCreateOrConnectWithoutProgrammesInput[]
    createMany?: programme_facilitatorsCreateManyProgrammesInputEnvelope
    connect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
  }

  export type programme_facilitatorsUpdateManyWithoutProgrammesNestedInput = {
    create?: XOR<programme_facilitatorsCreateWithoutProgrammesInput, programme_facilitatorsUncheckedCreateWithoutProgrammesInput> | programme_facilitatorsCreateWithoutProgrammesInput[] | programme_facilitatorsUncheckedCreateWithoutProgrammesInput[]
    connectOrCreate?: programme_facilitatorsCreateOrConnectWithoutProgrammesInput | programme_facilitatorsCreateOrConnectWithoutProgrammesInput[]
    upsert?: programme_facilitatorsUpsertWithWhereUniqueWithoutProgrammesInput | programme_facilitatorsUpsertWithWhereUniqueWithoutProgrammesInput[]
    createMany?: programme_facilitatorsCreateManyProgrammesInputEnvelope
    set?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    disconnect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    delete?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    connect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    update?: programme_facilitatorsUpdateWithWhereUniqueWithoutProgrammesInput | programme_facilitatorsUpdateWithWhereUniqueWithoutProgrammesInput[]
    updateMany?: programme_facilitatorsUpdateManyWithWhereWithoutProgrammesInput | programme_facilitatorsUpdateManyWithWhereWithoutProgrammesInput[]
    deleteMany?: programme_facilitatorsScalarWhereInput | programme_facilitatorsScalarWhereInput[]
  }

  export type usersUpdateOneRequiredWithoutProgrammesNestedInput = {
    create?: XOR<usersCreateWithoutProgrammesInput, usersUncheckedCreateWithoutProgrammesInput>
    connectOrCreate?: usersCreateOrConnectWithoutProgrammesInput
    upsert?: usersUpsertWithoutProgrammesInput
    connect?: usersWhereUniqueInput
    update?: XOR<XOR<usersUpdateToOneWithWhereWithoutProgrammesInput, usersUpdateWithoutProgrammesInput>, usersUncheckedUpdateWithoutProgrammesInput>
  }

  export type labsUpdateOneRequiredWithoutProgrammesNestedInput = {
    create?: XOR<labsCreateWithoutProgrammesInput, labsUncheckedCreateWithoutProgrammesInput>
    connectOrCreate?: labsCreateOrConnectWithoutProgrammesInput
    upsert?: labsUpsertWithoutProgrammesInput
    connect?: labsWhereUniqueInput
    update?: XOR<XOR<labsUpdateToOneWithWhereWithoutProgrammesInput, labsUpdateWithoutProgrammesInput>, labsUncheckedUpdateWithoutProgrammesInput>
  }

  export type programme_facilitatorsUncheckedUpdateManyWithoutProgrammesNestedInput = {
    create?: XOR<programme_facilitatorsCreateWithoutProgrammesInput, programme_facilitatorsUncheckedCreateWithoutProgrammesInput> | programme_facilitatorsCreateWithoutProgrammesInput[] | programme_facilitatorsUncheckedCreateWithoutProgrammesInput[]
    connectOrCreate?: programme_facilitatorsCreateOrConnectWithoutProgrammesInput | programme_facilitatorsCreateOrConnectWithoutProgrammesInput[]
    upsert?: programme_facilitatorsUpsertWithWhereUniqueWithoutProgrammesInput | programme_facilitatorsUpsertWithWhereUniqueWithoutProgrammesInput[]
    createMany?: programme_facilitatorsCreateManyProgrammesInputEnvelope
    set?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    disconnect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    delete?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    connect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    update?: programme_facilitatorsUpdateWithWhereUniqueWithoutProgrammesInput | programme_facilitatorsUpdateWithWhereUniqueWithoutProgrammesInput[]
    updateMany?: programme_facilitatorsUpdateManyWithWhereWithoutProgrammesInput | programme_facilitatorsUpdateManyWithWhereWithoutProgrammesInput[]
    deleteMany?: programme_facilitatorsScalarWhereInput | programme_facilitatorsScalarWhereInput[]
  }

  export type labsCreateNestedManyWithoutProvincesInput = {
    create?: XOR<labsCreateWithoutProvincesInput, labsUncheckedCreateWithoutProvincesInput> | labsCreateWithoutProvincesInput[] | labsUncheckedCreateWithoutProvincesInput[]
    connectOrCreate?: labsCreateOrConnectWithoutProvincesInput | labsCreateOrConnectWithoutProvincesInput[]
    createMany?: labsCreateManyProvincesInputEnvelope
    connect?: labsWhereUniqueInput | labsWhereUniqueInput[]
  }

  export type labsUncheckedCreateNestedManyWithoutProvincesInput = {
    create?: XOR<labsCreateWithoutProvincesInput, labsUncheckedCreateWithoutProvincesInput> | labsCreateWithoutProvincesInput[] | labsUncheckedCreateWithoutProvincesInput[]
    connectOrCreate?: labsCreateOrConnectWithoutProvincesInput | labsCreateOrConnectWithoutProvincesInput[]
    createMany?: labsCreateManyProvincesInputEnvelope
    connect?: labsWhereUniqueInput | labsWhereUniqueInput[]
  }

  export type labsUpdateManyWithoutProvincesNestedInput = {
    create?: XOR<labsCreateWithoutProvincesInput, labsUncheckedCreateWithoutProvincesInput> | labsCreateWithoutProvincesInput[] | labsUncheckedCreateWithoutProvincesInput[]
    connectOrCreate?: labsCreateOrConnectWithoutProvincesInput | labsCreateOrConnectWithoutProvincesInput[]
    upsert?: labsUpsertWithWhereUniqueWithoutProvincesInput | labsUpsertWithWhereUniqueWithoutProvincesInput[]
    createMany?: labsCreateManyProvincesInputEnvelope
    set?: labsWhereUniqueInput | labsWhereUniqueInput[]
    disconnect?: labsWhereUniqueInput | labsWhereUniqueInput[]
    delete?: labsWhereUniqueInput | labsWhereUniqueInput[]
    connect?: labsWhereUniqueInput | labsWhereUniqueInput[]
    update?: labsUpdateWithWhereUniqueWithoutProvincesInput | labsUpdateWithWhereUniqueWithoutProvincesInput[]
    updateMany?: labsUpdateManyWithWhereWithoutProvincesInput | labsUpdateManyWithWhereWithoutProvincesInput[]
    deleteMany?: labsScalarWhereInput | labsScalarWhereInput[]
  }

  export type labsUncheckedUpdateManyWithoutProvincesNestedInput = {
    create?: XOR<labsCreateWithoutProvincesInput, labsUncheckedCreateWithoutProvincesInput> | labsCreateWithoutProvincesInput[] | labsUncheckedCreateWithoutProvincesInput[]
    connectOrCreate?: labsCreateOrConnectWithoutProvincesInput | labsCreateOrConnectWithoutProvincesInput[]
    upsert?: labsUpsertWithWhereUniqueWithoutProvincesInput | labsUpsertWithWhereUniqueWithoutProvincesInput[]
    createMany?: labsCreateManyProvincesInputEnvelope
    set?: labsWhereUniqueInput | labsWhereUniqueInput[]
    disconnect?: labsWhereUniqueInput | labsWhereUniqueInput[]
    delete?: labsWhereUniqueInput | labsWhereUniqueInput[]
    connect?: labsWhereUniqueInput | labsWhereUniqueInput[]
    update?: labsUpdateWithWhereUniqueWithoutProvincesInput | labsUpdateWithWhereUniqueWithoutProvincesInput[]
    updateMany?: labsUpdateManyWithWhereWithoutProvincesInput | labsUpdateManyWithWhereWithoutProvincesInput[]
    deleteMany?: labsScalarWhereInput | labsScalarWhereInput[]
  }

  export type activity_logsCreateNestedManyWithoutUsersInput = {
    create?: XOR<activity_logsCreateWithoutUsersInput, activity_logsUncheckedCreateWithoutUsersInput> | activity_logsCreateWithoutUsersInput[] | activity_logsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: activity_logsCreateOrConnectWithoutUsersInput | activity_logsCreateOrConnectWithoutUsersInput[]
    createMany?: activity_logsCreateManyUsersInputEnvelope
    connect?: activity_logsWhereUniqueInput | activity_logsWhereUniqueInput[]
  }

  export type announcementsCreateNestedManyWithoutUsersInput = {
    create?: XOR<announcementsCreateWithoutUsersInput, announcementsUncheckedCreateWithoutUsersInput> | announcementsCreateWithoutUsersInput[] | announcementsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: announcementsCreateOrConnectWithoutUsersInput | announcementsCreateOrConnectWithoutUsersInput[]
    createMany?: announcementsCreateManyUsersInputEnvelope
    connect?: announcementsWhereUniqueInput | announcementsWhereUniqueInput[]
  }

  export type assetsCreateNestedManyWithoutUsersInput = {
    create?: XOR<assetsCreateWithoutUsersInput, assetsUncheckedCreateWithoutUsersInput> | assetsCreateWithoutUsersInput[] | assetsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: assetsCreateOrConnectWithoutUsersInput | assetsCreateOrConnectWithoutUsersInput[]
    createMany?: assetsCreateManyUsersInputEnvelope
    connect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
  }

  export type attendance_auditsCreateNestedManyWithoutUsersInput = {
    create?: XOR<attendance_auditsCreateWithoutUsersInput, attendance_auditsUncheckedCreateWithoutUsersInput> | attendance_auditsCreateWithoutUsersInput[] | attendance_auditsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: attendance_auditsCreateOrConnectWithoutUsersInput | attendance_auditsCreateOrConnectWithoutUsersInput[]
    createMany?: attendance_auditsCreateManyUsersInputEnvelope
    connect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
  }

  export type attendance_logsCreateNestedManyWithoutUsersInput = {
    create?: XOR<attendance_logsCreateWithoutUsersInput, attendance_logsUncheckedCreateWithoutUsersInput> | attendance_logsCreateWithoutUsersInput[] | attendance_logsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: attendance_logsCreateOrConnectWithoutUsersInput | attendance_logsCreateOrConnectWithoutUsersInput[]
    createMany?: attendance_logsCreateManyUsersInputEnvelope
    connect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
  }

  export type enquiriesCreateNestedManyWithoutUsersInput = {
    create?: XOR<enquiriesCreateWithoutUsersInput, enquiriesUncheckedCreateWithoutUsersInput> | enquiriesCreateWithoutUsersInput[] | enquiriesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: enquiriesCreateOrConnectWithoutUsersInput | enquiriesCreateOrConnectWithoutUsersInput[]
    createMany?: enquiriesCreateManyUsersInputEnvelope
    connect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
  }

  export type programme_facilitatorsCreateNestedManyWithoutUsersInput = {
    create?: XOR<programme_facilitatorsCreateWithoutUsersInput, programme_facilitatorsUncheckedCreateWithoutUsersInput> | programme_facilitatorsCreateWithoutUsersInput[] | programme_facilitatorsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: programme_facilitatorsCreateOrConnectWithoutUsersInput | programme_facilitatorsCreateOrConnectWithoutUsersInput[]
    createMany?: programme_facilitatorsCreateManyUsersInputEnvelope
    connect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
  }

  export type programmesCreateNestedManyWithoutUsersInput = {
    create?: XOR<programmesCreateWithoutUsersInput, programmesUncheckedCreateWithoutUsersInput> | programmesCreateWithoutUsersInput[] | programmesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: programmesCreateOrConnectWithoutUsersInput | programmesCreateOrConnectWithoutUsersInput[]
    createMany?: programmesCreateManyUsersInputEnvelope
    connect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
  }

  export type labsCreateNestedOneWithoutUsersInput = {
    create?: XOR<labsCreateWithoutUsersInput, labsUncheckedCreateWithoutUsersInput>
    connectOrCreate?: labsCreateOrConnectWithoutUsersInput
    connect?: labsWhereUniqueInput
  }

  export type activity_logsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<activity_logsCreateWithoutUsersInput, activity_logsUncheckedCreateWithoutUsersInput> | activity_logsCreateWithoutUsersInput[] | activity_logsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: activity_logsCreateOrConnectWithoutUsersInput | activity_logsCreateOrConnectWithoutUsersInput[]
    createMany?: activity_logsCreateManyUsersInputEnvelope
    connect?: activity_logsWhereUniqueInput | activity_logsWhereUniqueInput[]
  }

  export type announcementsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<announcementsCreateWithoutUsersInput, announcementsUncheckedCreateWithoutUsersInput> | announcementsCreateWithoutUsersInput[] | announcementsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: announcementsCreateOrConnectWithoutUsersInput | announcementsCreateOrConnectWithoutUsersInput[]
    createMany?: announcementsCreateManyUsersInputEnvelope
    connect?: announcementsWhereUniqueInput | announcementsWhereUniqueInput[]
  }

  export type assetsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<assetsCreateWithoutUsersInput, assetsUncheckedCreateWithoutUsersInput> | assetsCreateWithoutUsersInput[] | assetsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: assetsCreateOrConnectWithoutUsersInput | assetsCreateOrConnectWithoutUsersInput[]
    createMany?: assetsCreateManyUsersInputEnvelope
    connect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
  }

  export type attendance_auditsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<attendance_auditsCreateWithoutUsersInput, attendance_auditsUncheckedCreateWithoutUsersInput> | attendance_auditsCreateWithoutUsersInput[] | attendance_auditsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: attendance_auditsCreateOrConnectWithoutUsersInput | attendance_auditsCreateOrConnectWithoutUsersInput[]
    createMany?: attendance_auditsCreateManyUsersInputEnvelope
    connect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
  }

  export type attendance_logsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<attendance_logsCreateWithoutUsersInput, attendance_logsUncheckedCreateWithoutUsersInput> | attendance_logsCreateWithoutUsersInput[] | attendance_logsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: attendance_logsCreateOrConnectWithoutUsersInput | attendance_logsCreateOrConnectWithoutUsersInput[]
    createMany?: attendance_logsCreateManyUsersInputEnvelope
    connect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
  }

  export type enquiriesUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<enquiriesCreateWithoutUsersInput, enquiriesUncheckedCreateWithoutUsersInput> | enquiriesCreateWithoutUsersInput[] | enquiriesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: enquiriesCreateOrConnectWithoutUsersInput | enquiriesCreateOrConnectWithoutUsersInput[]
    createMany?: enquiriesCreateManyUsersInputEnvelope
    connect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
  }

  export type programme_facilitatorsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<programme_facilitatorsCreateWithoutUsersInput, programme_facilitatorsUncheckedCreateWithoutUsersInput> | programme_facilitatorsCreateWithoutUsersInput[] | programme_facilitatorsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: programme_facilitatorsCreateOrConnectWithoutUsersInput | programme_facilitatorsCreateOrConnectWithoutUsersInput[]
    createMany?: programme_facilitatorsCreateManyUsersInputEnvelope
    connect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
  }

  export type programmesUncheckedCreateNestedManyWithoutUsersInput = {
    create?: XOR<programmesCreateWithoutUsersInput, programmesUncheckedCreateWithoutUsersInput> | programmesCreateWithoutUsersInput[] | programmesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: programmesCreateOrConnectWithoutUsersInput | programmesCreateOrConnectWithoutUsersInput[]
    createMany?: programmesCreateManyUsersInputEnvelope
    connect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
  }

  export type activity_logsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<activity_logsCreateWithoutUsersInput, activity_logsUncheckedCreateWithoutUsersInput> | activity_logsCreateWithoutUsersInput[] | activity_logsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: activity_logsCreateOrConnectWithoutUsersInput | activity_logsCreateOrConnectWithoutUsersInput[]
    upsert?: activity_logsUpsertWithWhereUniqueWithoutUsersInput | activity_logsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: activity_logsCreateManyUsersInputEnvelope
    set?: activity_logsWhereUniqueInput | activity_logsWhereUniqueInput[]
    disconnect?: activity_logsWhereUniqueInput | activity_logsWhereUniqueInput[]
    delete?: activity_logsWhereUniqueInput | activity_logsWhereUniqueInput[]
    connect?: activity_logsWhereUniqueInput | activity_logsWhereUniqueInput[]
    update?: activity_logsUpdateWithWhereUniqueWithoutUsersInput | activity_logsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: activity_logsUpdateManyWithWhereWithoutUsersInput | activity_logsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: activity_logsScalarWhereInput | activity_logsScalarWhereInput[]
  }

  export type announcementsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<announcementsCreateWithoutUsersInput, announcementsUncheckedCreateWithoutUsersInput> | announcementsCreateWithoutUsersInput[] | announcementsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: announcementsCreateOrConnectWithoutUsersInput | announcementsCreateOrConnectWithoutUsersInput[]
    upsert?: announcementsUpsertWithWhereUniqueWithoutUsersInput | announcementsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: announcementsCreateManyUsersInputEnvelope
    set?: announcementsWhereUniqueInput | announcementsWhereUniqueInput[]
    disconnect?: announcementsWhereUniqueInput | announcementsWhereUniqueInput[]
    delete?: announcementsWhereUniqueInput | announcementsWhereUniqueInput[]
    connect?: announcementsWhereUniqueInput | announcementsWhereUniqueInput[]
    update?: announcementsUpdateWithWhereUniqueWithoutUsersInput | announcementsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: announcementsUpdateManyWithWhereWithoutUsersInput | announcementsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: announcementsScalarWhereInput | announcementsScalarWhereInput[]
  }

  export type assetsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<assetsCreateWithoutUsersInput, assetsUncheckedCreateWithoutUsersInput> | assetsCreateWithoutUsersInput[] | assetsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: assetsCreateOrConnectWithoutUsersInput | assetsCreateOrConnectWithoutUsersInput[]
    upsert?: assetsUpsertWithWhereUniqueWithoutUsersInput | assetsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: assetsCreateManyUsersInputEnvelope
    set?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    disconnect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    delete?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    connect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    update?: assetsUpdateWithWhereUniqueWithoutUsersInput | assetsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: assetsUpdateManyWithWhereWithoutUsersInput | assetsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: assetsScalarWhereInput | assetsScalarWhereInput[]
  }

  export type attendance_auditsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<attendance_auditsCreateWithoutUsersInput, attendance_auditsUncheckedCreateWithoutUsersInput> | attendance_auditsCreateWithoutUsersInput[] | attendance_auditsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: attendance_auditsCreateOrConnectWithoutUsersInput | attendance_auditsCreateOrConnectWithoutUsersInput[]
    upsert?: attendance_auditsUpsertWithWhereUniqueWithoutUsersInput | attendance_auditsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: attendance_auditsCreateManyUsersInputEnvelope
    set?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    disconnect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    delete?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    connect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    update?: attendance_auditsUpdateWithWhereUniqueWithoutUsersInput | attendance_auditsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: attendance_auditsUpdateManyWithWhereWithoutUsersInput | attendance_auditsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: attendance_auditsScalarWhereInput | attendance_auditsScalarWhereInput[]
  }

  export type attendance_logsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<attendance_logsCreateWithoutUsersInput, attendance_logsUncheckedCreateWithoutUsersInput> | attendance_logsCreateWithoutUsersInput[] | attendance_logsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: attendance_logsCreateOrConnectWithoutUsersInput | attendance_logsCreateOrConnectWithoutUsersInput[]
    upsert?: attendance_logsUpsertWithWhereUniqueWithoutUsersInput | attendance_logsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: attendance_logsCreateManyUsersInputEnvelope
    set?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    disconnect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    delete?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    connect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    update?: attendance_logsUpdateWithWhereUniqueWithoutUsersInput | attendance_logsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: attendance_logsUpdateManyWithWhereWithoutUsersInput | attendance_logsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: attendance_logsScalarWhereInput | attendance_logsScalarWhereInput[]
  }

  export type enquiriesUpdateManyWithoutUsersNestedInput = {
    create?: XOR<enquiriesCreateWithoutUsersInput, enquiriesUncheckedCreateWithoutUsersInput> | enquiriesCreateWithoutUsersInput[] | enquiriesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: enquiriesCreateOrConnectWithoutUsersInput | enquiriesCreateOrConnectWithoutUsersInput[]
    upsert?: enquiriesUpsertWithWhereUniqueWithoutUsersInput | enquiriesUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: enquiriesCreateManyUsersInputEnvelope
    set?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    disconnect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    delete?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    connect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    update?: enquiriesUpdateWithWhereUniqueWithoutUsersInput | enquiriesUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: enquiriesUpdateManyWithWhereWithoutUsersInput | enquiriesUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: enquiriesScalarWhereInput | enquiriesScalarWhereInput[]
  }

  export type programme_facilitatorsUpdateManyWithoutUsersNestedInput = {
    create?: XOR<programme_facilitatorsCreateWithoutUsersInput, programme_facilitatorsUncheckedCreateWithoutUsersInput> | programme_facilitatorsCreateWithoutUsersInput[] | programme_facilitatorsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: programme_facilitatorsCreateOrConnectWithoutUsersInput | programme_facilitatorsCreateOrConnectWithoutUsersInput[]
    upsert?: programme_facilitatorsUpsertWithWhereUniqueWithoutUsersInput | programme_facilitatorsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: programme_facilitatorsCreateManyUsersInputEnvelope
    set?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    disconnect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    delete?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    connect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    update?: programme_facilitatorsUpdateWithWhereUniqueWithoutUsersInput | programme_facilitatorsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: programme_facilitatorsUpdateManyWithWhereWithoutUsersInput | programme_facilitatorsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: programme_facilitatorsScalarWhereInput | programme_facilitatorsScalarWhereInput[]
  }

  export type programmesUpdateManyWithoutUsersNestedInput = {
    create?: XOR<programmesCreateWithoutUsersInput, programmesUncheckedCreateWithoutUsersInput> | programmesCreateWithoutUsersInput[] | programmesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: programmesCreateOrConnectWithoutUsersInput | programmesCreateOrConnectWithoutUsersInput[]
    upsert?: programmesUpsertWithWhereUniqueWithoutUsersInput | programmesUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: programmesCreateManyUsersInputEnvelope
    set?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    disconnect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    delete?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    connect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    update?: programmesUpdateWithWhereUniqueWithoutUsersInput | programmesUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: programmesUpdateManyWithWhereWithoutUsersInput | programmesUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: programmesScalarWhereInput | programmesScalarWhereInput[]
  }

  export type labsUpdateOneWithoutUsersNestedInput = {
    create?: XOR<labsCreateWithoutUsersInput, labsUncheckedCreateWithoutUsersInput>
    connectOrCreate?: labsCreateOrConnectWithoutUsersInput
    upsert?: labsUpsertWithoutUsersInput
    disconnect?: labsWhereInput | boolean
    delete?: labsWhereInput | boolean
    connect?: labsWhereUniqueInput
    update?: XOR<XOR<labsUpdateToOneWithWhereWithoutUsersInput, labsUpdateWithoutUsersInput>, labsUncheckedUpdateWithoutUsersInput>
  }

  export type activity_logsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<activity_logsCreateWithoutUsersInput, activity_logsUncheckedCreateWithoutUsersInput> | activity_logsCreateWithoutUsersInput[] | activity_logsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: activity_logsCreateOrConnectWithoutUsersInput | activity_logsCreateOrConnectWithoutUsersInput[]
    upsert?: activity_logsUpsertWithWhereUniqueWithoutUsersInput | activity_logsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: activity_logsCreateManyUsersInputEnvelope
    set?: activity_logsWhereUniqueInput | activity_logsWhereUniqueInput[]
    disconnect?: activity_logsWhereUniqueInput | activity_logsWhereUniqueInput[]
    delete?: activity_logsWhereUniqueInput | activity_logsWhereUniqueInput[]
    connect?: activity_logsWhereUniqueInput | activity_logsWhereUniqueInput[]
    update?: activity_logsUpdateWithWhereUniqueWithoutUsersInput | activity_logsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: activity_logsUpdateManyWithWhereWithoutUsersInput | activity_logsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: activity_logsScalarWhereInput | activity_logsScalarWhereInput[]
  }

  export type announcementsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<announcementsCreateWithoutUsersInput, announcementsUncheckedCreateWithoutUsersInput> | announcementsCreateWithoutUsersInput[] | announcementsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: announcementsCreateOrConnectWithoutUsersInput | announcementsCreateOrConnectWithoutUsersInput[]
    upsert?: announcementsUpsertWithWhereUniqueWithoutUsersInput | announcementsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: announcementsCreateManyUsersInputEnvelope
    set?: announcementsWhereUniqueInput | announcementsWhereUniqueInput[]
    disconnect?: announcementsWhereUniqueInput | announcementsWhereUniqueInput[]
    delete?: announcementsWhereUniqueInput | announcementsWhereUniqueInput[]
    connect?: announcementsWhereUniqueInput | announcementsWhereUniqueInput[]
    update?: announcementsUpdateWithWhereUniqueWithoutUsersInput | announcementsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: announcementsUpdateManyWithWhereWithoutUsersInput | announcementsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: announcementsScalarWhereInput | announcementsScalarWhereInput[]
  }

  export type assetsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<assetsCreateWithoutUsersInput, assetsUncheckedCreateWithoutUsersInput> | assetsCreateWithoutUsersInput[] | assetsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: assetsCreateOrConnectWithoutUsersInput | assetsCreateOrConnectWithoutUsersInput[]
    upsert?: assetsUpsertWithWhereUniqueWithoutUsersInput | assetsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: assetsCreateManyUsersInputEnvelope
    set?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    disconnect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    delete?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    connect?: assetsWhereUniqueInput | assetsWhereUniqueInput[]
    update?: assetsUpdateWithWhereUniqueWithoutUsersInput | assetsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: assetsUpdateManyWithWhereWithoutUsersInput | assetsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: assetsScalarWhereInput | assetsScalarWhereInput[]
  }

  export type attendance_auditsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<attendance_auditsCreateWithoutUsersInput, attendance_auditsUncheckedCreateWithoutUsersInput> | attendance_auditsCreateWithoutUsersInput[] | attendance_auditsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: attendance_auditsCreateOrConnectWithoutUsersInput | attendance_auditsCreateOrConnectWithoutUsersInput[]
    upsert?: attendance_auditsUpsertWithWhereUniqueWithoutUsersInput | attendance_auditsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: attendance_auditsCreateManyUsersInputEnvelope
    set?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    disconnect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    delete?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    connect?: attendance_auditsWhereUniqueInput | attendance_auditsWhereUniqueInput[]
    update?: attendance_auditsUpdateWithWhereUniqueWithoutUsersInput | attendance_auditsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: attendance_auditsUpdateManyWithWhereWithoutUsersInput | attendance_auditsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: attendance_auditsScalarWhereInput | attendance_auditsScalarWhereInput[]
  }

  export type attendance_logsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<attendance_logsCreateWithoutUsersInput, attendance_logsUncheckedCreateWithoutUsersInput> | attendance_logsCreateWithoutUsersInput[] | attendance_logsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: attendance_logsCreateOrConnectWithoutUsersInput | attendance_logsCreateOrConnectWithoutUsersInput[]
    upsert?: attendance_logsUpsertWithWhereUniqueWithoutUsersInput | attendance_logsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: attendance_logsCreateManyUsersInputEnvelope
    set?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    disconnect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    delete?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    connect?: attendance_logsWhereUniqueInput | attendance_logsWhereUniqueInput[]
    update?: attendance_logsUpdateWithWhereUniqueWithoutUsersInput | attendance_logsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: attendance_logsUpdateManyWithWhereWithoutUsersInput | attendance_logsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: attendance_logsScalarWhereInput | attendance_logsScalarWhereInput[]
  }

  export type enquiriesUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<enquiriesCreateWithoutUsersInput, enquiriesUncheckedCreateWithoutUsersInput> | enquiriesCreateWithoutUsersInput[] | enquiriesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: enquiriesCreateOrConnectWithoutUsersInput | enquiriesCreateOrConnectWithoutUsersInput[]
    upsert?: enquiriesUpsertWithWhereUniqueWithoutUsersInput | enquiriesUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: enquiriesCreateManyUsersInputEnvelope
    set?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    disconnect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    delete?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    connect?: enquiriesWhereUniqueInput | enquiriesWhereUniqueInput[]
    update?: enquiriesUpdateWithWhereUniqueWithoutUsersInput | enquiriesUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: enquiriesUpdateManyWithWhereWithoutUsersInput | enquiriesUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: enquiriesScalarWhereInput | enquiriesScalarWhereInput[]
  }

  export type programme_facilitatorsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<programme_facilitatorsCreateWithoutUsersInput, programme_facilitatorsUncheckedCreateWithoutUsersInput> | programme_facilitatorsCreateWithoutUsersInput[] | programme_facilitatorsUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: programme_facilitatorsCreateOrConnectWithoutUsersInput | programme_facilitatorsCreateOrConnectWithoutUsersInput[]
    upsert?: programme_facilitatorsUpsertWithWhereUniqueWithoutUsersInput | programme_facilitatorsUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: programme_facilitatorsCreateManyUsersInputEnvelope
    set?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    disconnect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    delete?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    connect?: programme_facilitatorsWhereUniqueInput | programme_facilitatorsWhereUniqueInput[]
    update?: programme_facilitatorsUpdateWithWhereUniqueWithoutUsersInput | programme_facilitatorsUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: programme_facilitatorsUpdateManyWithWhereWithoutUsersInput | programme_facilitatorsUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: programme_facilitatorsScalarWhereInput | programme_facilitatorsScalarWhereInput[]
  }

  export type programmesUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: XOR<programmesCreateWithoutUsersInput, programmesUncheckedCreateWithoutUsersInput> | programmesCreateWithoutUsersInput[] | programmesUncheckedCreateWithoutUsersInput[]
    connectOrCreate?: programmesCreateOrConnectWithoutUsersInput | programmesCreateOrConnectWithoutUsersInput[]
    upsert?: programmesUpsertWithWhereUniqueWithoutUsersInput | programmesUpsertWithWhereUniqueWithoutUsersInput[]
    createMany?: programmesCreateManyUsersInputEnvelope
    set?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    disconnect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    delete?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    connect?: programmesWhereUniqueInput | programmesWhereUniqueInput[]
    update?: programmesUpdateWithWhereUniqueWithoutUsersInput | programmesUpdateWithWhereUniqueWithoutUsersInput[]
    updateMany?: programmesUpdateManyWithWhereWithoutUsersInput | programmesUpdateManyWithWhereWithoutUsersInput[]
    deleteMany?: programmesScalarWhereInput | programmesScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type labsCreateWithoutVisitorsInput = {
    name: string
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesCreateNestedManyWithoutLabsInput
    provinces: provincesCreateNestedOneWithoutLabsInput
    programmes?: programmesCreateNestedManyWithoutLabsInput
    users?: usersCreateNestedManyWithoutLabsInput
  }

  export type labsUncheckedCreateWithoutVisitorsInput = {
    id?: number
    name: string
    province_id: number
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsUncheckedCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutLabsInput
    programmes?: programmesUncheckedCreateNestedManyWithoutLabsInput
    users?: usersUncheckedCreateNestedManyWithoutLabsInput
  }

  export type labsCreateOrConnectWithoutVisitorsInput = {
    where: labsWhereUniqueInput
    create: XOR<labsCreateWithoutVisitorsInput, labsUncheckedCreateWithoutVisitorsInput>
  }

  export type labsUpsertWithoutVisitorsInput = {
    update: XOR<labsUpdateWithoutVisitorsInput, labsUncheckedUpdateWithoutVisitorsInput>
    create: XOR<labsCreateWithoutVisitorsInput, labsUncheckedCreateWithoutVisitorsInput>
    where?: labsWhereInput
  }

  export type labsUpdateToOneWithWhereWithoutVisitorsInput = {
    where?: labsWhereInput
    data: XOR<labsUpdateWithoutVisitorsInput, labsUncheckedUpdateWithoutVisitorsInput>
  }

  export type labsUpdateWithoutVisitorsInput = {
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUpdateManyWithoutLabsNestedInput
    provinces?: provincesUpdateOneRequiredWithoutLabsNestedInput
    programmes?: programmesUpdateManyWithoutLabsNestedInput
    users?: usersUpdateManyWithoutLabsNestedInput
  }

  export type labsUncheckedUpdateWithoutVisitorsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    province_id?: IntFieldUpdateOperationsInput | number
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUncheckedUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutLabsNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutLabsNestedInput
    users?: usersUncheckedUpdateManyWithoutLabsNestedInput
  }

  export type usersCreateWithoutActivity_logsInput = {
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    announcements?: announcementsCreateNestedManyWithoutUsersInput
    assets?: assetsCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutUsersInput
    programmes?: programmesCreateNestedManyWithoutUsersInput
    labs?: labsCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutActivity_logsInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id?: number | null
    active: boolean
    announcements?: announcementsUncheckedCreateNestedManyWithoutUsersInput
    assets?: assetsUncheckedCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutUsersInput
    programmes?: programmesUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutActivity_logsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutActivity_logsInput, usersUncheckedCreateWithoutActivity_logsInput>
  }

  export type usersUpsertWithoutActivity_logsInput = {
    update: XOR<usersUpdateWithoutActivity_logsInput, usersUncheckedUpdateWithoutActivity_logsInput>
    create: XOR<usersCreateWithoutActivity_logsInput, usersUncheckedCreateWithoutActivity_logsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutActivity_logsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutActivity_logsInput, usersUncheckedUpdateWithoutActivity_logsInput>
  }

  export type usersUpdateWithoutActivity_logsInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    announcements?: announcementsUpdateManyWithoutUsersNestedInput
    assets?: assetsUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutUsersNestedInput
    programmes?: programmesUpdateManyWithoutUsersNestedInput
    labs?: labsUpdateOneWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutActivity_logsInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    assigned_lab_id?: NullableIntFieldUpdateOperationsInput | number | null
    active?: BoolFieldUpdateOperationsInput | boolean
    announcements?: announcementsUncheckedUpdateManyWithoutUsersNestedInput
    assets?: assetsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutUsersNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type usersCreateWithoutAnnouncementsInput = {
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    activity_logs?: activity_logsCreateNestedManyWithoutUsersInput
    assets?: assetsCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutUsersInput
    programmes?: programmesCreateNestedManyWithoutUsersInput
    labs?: labsCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutAnnouncementsInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id?: number | null
    active: boolean
    activity_logs?: activity_logsUncheckedCreateNestedManyWithoutUsersInput
    assets?: assetsUncheckedCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutUsersInput
    programmes?: programmesUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutAnnouncementsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutAnnouncementsInput, usersUncheckedCreateWithoutAnnouncementsInput>
  }

  export type usersUpsertWithoutAnnouncementsInput = {
    update: XOR<usersUpdateWithoutAnnouncementsInput, usersUncheckedUpdateWithoutAnnouncementsInput>
    create: XOR<usersCreateWithoutAnnouncementsInput, usersUncheckedCreateWithoutAnnouncementsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutAnnouncementsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutAnnouncementsInput, usersUncheckedUpdateWithoutAnnouncementsInput>
  }

  export type usersUpdateWithoutAnnouncementsInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUpdateManyWithoutUsersNestedInput
    assets?: assetsUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutUsersNestedInput
    programmes?: programmesUpdateManyWithoutUsersNestedInput
    labs?: labsUpdateOneWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutAnnouncementsInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    assigned_lab_id?: NullableIntFieldUpdateOperationsInput | number | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUncheckedUpdateManyWithoutUsersNestedInput
    assets?: assetsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutUsersNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type usersCreateWithoutAssetsInput = {
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    activity_logs?: activity_logsCreateNestedManyWithoutUsersInput
    announcements?: announcementsCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutUsersInput
    programmes?: programmesCreateNestedManyWithoutUsersInput
    labs?: labsCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutAssetsInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id?: number | null
    active: boolean
    activity_logs?: activity_logsUncheckedCreateNestedManyWithoutUsersInput
    announcements?: announcementsUncheckedCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutUsersInput
    programmes?: programmesUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutAssetsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutAssetsInput, usersUncheckedCreateWithoutAssetsInput>
  }

  export type labsCreateWithoutAssetsInput = {
    name: string
    latitude: number
    longitude: number
    radius_meters: number
    attendance_logs?: attendance_logsCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesCreateNestedManyWithoutLabsInput
    provinces: provincesCreateNestedOneWithoutLabsInput
    programmes?: programmesCreateNestedManyWithoutLabsInput
    users?: usersCreateNestedManyWithoutLabsInput
    visitors?: visitorsCreateNestedManyWithoutLabsInput
  }

  export type labsUncheckedCreateWithoutAssetsInput = {
    id?: number
    name: string
    province_id: number
    latitude: number
    longitude: number
    radius_meters: number
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutLabsInput
    programmes?: programmesUncheckedCreateNestedManyWithoutLabsInput
    users?: usersUncheckedCreateNestedManyWithoutLabsInput
    visitors?: visitorsUncheckedCreateNestedManyWithoutLabsInput
  }

  export type labsCreateOrConnectWithoutAssetsInput = {
    where: labsWhereUniqueInput
    create: XOR<labsCreateWithoutAssetsInput, labsUncheckedCreateWithoutAssetsInput>
  }

  export type usersUpsertWithoutAssetsInput = {
    update: XOR<usersUpdateWithoutAssetsInput, usersUncheckedUpdateWithoutAssetsInput>
    create: XOR<usersCreateWithoutAssetsInput, usersUncheckedCreateWithoutAssetsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutAssetsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutAssetsInput, usersUncheckedUpdateWithoutAssetsInput>
  }

  export type usersUpdateWithoutAssetsInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutUsersNestedInput
    programmes?: programmesUpdateManyWithoutUsersNestedInput
    labs?: labsUpdateOneWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutAssetsInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    assigned_lab_id?: NullableIntFieldUpdateOperationsInput | number | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUncheckedUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutUsersNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type labsUpsertWithoutAssetsInput = {
    update: XOR<labsUpdateWithoutAssetsInput, labsUncheckedUpdateWithoutAssetsInput>
    create: XOR<labsCreateWithoutAssetsInput, labsUncheckedCreateWithoutAssetsInput>
    where?: labsWhereInput
  }

  export type labsUpdateToOneWithWhereWithoutAssetsInput = {
    where?: labsWhereInput
    data: XOR<labsUpdateWithoutAssetsInput, labsUncheckedUpdateWithoutAssetsInput>
  }

  export type labsUpdateWithoutAssetsInput = {
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    attendance_logs?: attendance_logsUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUpdateManyWithoutLabsNestedInput
    provinces?: provincesUpdateOneRequiredWithoutLabsNestedInput
    programmes?: programmesUpdateManyWithoutLabsNestedInput
    users?: usersUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUpdateManyWithoutLabsNestedInput
  }

  export type labsUncheckedUpdateWithoutAssetsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    province_id?: IntFieldUpdateOperationsInput | number
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutLabsNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutLabsNestedInput
    users?: usersUncheckedUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUncheckedUpdateManyWithoutLabsNestedInput
  }

  export type attendance_logsCreateWithoutAttendance_auditsInput = {
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
    labs: labsCreateNestedOneWithoutAttendance_logsInput
    users: usersCreateNestedOneWithoutAttendance_logsInput
  }

  export type attendance_logsUncheckedCreateWithoutAttendance_auditsInput = {
    id?: number
    user_id: number
    lab_id: number
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
  }

  export type attendance_logsCreateOrConnectWithoutAttendance_auditsInput = {
    where: attendance_logsWhereUniqueInput
    create: XOR<attendance_logsCreateWithoutAttendance_auditsInput, attendance_logsUncheckedCreateWithoutAttendance_auditsInput>
  }

  export type usersCreateWithoutAttendance_auditsInput = {
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    activity_logs?: activity_logsCreateNestedManyWithoutUsersInput
    announcements?: announcementsCreateNestedManyWithoutUsersInput
    assets?: assetsCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutUsersInput
    programmes?: programmesCreateNestedManyWithoutUsersInput
    labs?: labsCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutAttendance_auditsInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id?: number | null
    active: boolean
    activity_logs?: activity_logsUncheckedCreateNestedManyWithoutUsersInput
    announcements?: announcementsUncheckedCreateNestedManyWithoutUsersInput
    assets?: assetsUncheckedCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutUsersInput
    programmes?: programmesUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutAttendance_auditsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutAttendance_auditsInput, usersUncheckedCreateWithoutAttendance_auditsInput>
  }

  export type attendance_logsUpsertWithoutAttendance_auditsInput = {
    update: XOR<attendance_logsUpdateWithoutAttendance_auditsInput, attendance_logsUncheckedUpdateWithoutAttendance_auditsInput>
    create: XOR<attendance_logsCreateWithoutAttendance_auditsInput, attendance_logsUncheckedCreateWithoutAttendance_auditsInput>
    where?: attendance_logsWhereInput
  }

  export type attendance_logsUpdateToOneWithWhereWithoutAttendance_auditsInput = {
    where?: attendance_logsWhereInput
    data: XOR<attendance_logsUpdateWithoutAttendance_auditsInput, attendance_logsUncheckedUpdateWithoutAttendance_auditsInput>
  }

  export type attendance_logsUpdateWithoutAttendance_auditsInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    labs?: labsUpdateOneRequiredWithoutAttendance_logsNestedInput
    users?: usersUpdateOneRequiredWithoutAttendance_logsNestedInput
  }

  export type attendance_logsUncheckedUpdateWithoutAttendance_auditsInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: IntFieldUpdateOperationsInput | number
    lab_id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type usersUpsertWithoutAttendance_auditsInput = {
    update: XOR<usersUpdateWithoutAttendance_auditsInput, usersUncheckedUpdateWithoutAttendance_auditsInput>
    create: XOR<usersCreateWithoutAttendance_auditsInput, usersUncheckedCreateWithoutAttendance_auditsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutAttendance_auditsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutAttendance_auditsInput, usersUncheckedUpdateWithoutAttendance_auditsInput>
  }

  export type usersUpdateWithoutAttendance_auditsInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUpdateManyWithoutUsersNestedInput
    assets?: assetsUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutUsersNestedInput
    programmes?: programmesUpdateManyWithoutUsersNestedInput
    labs?: labsUpdateOneWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutAttendance_auditsInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    assigned_lab_id?: NullableIntFieldUpdateOperationsInput | number | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUncheckedUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUncheckedUpdateManyWithoutUsersNestedInput
    assets?: assetsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutUsersNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type attendance_auditsCreateWithoutAttendance_logsInput = {
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string | null
    users: usersCreateNestedOneWithoutAttendance_auditsInput
  }

  export type attendance_auditsUncheckedCreateWithoutAttendance_logsInput = {
    id?: number
    changed_by: number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string | null
  }

  export type attendance_auditsCreateOrConnectWithoutAttendance_logsInput = {
    where: attendance_auditsWhereUniqueInput
    create: XOR<attendance_auditsCreateWithoutAttendance_logsInput, attendance_auditsUncheckedCreateWithoutAttendance_logsInput>
  }

  export type attendance_auditsCreateManyAttendance_logsInputEnvelope = {
    data: attendance_auditsCreateManyAttendance_logsInput | attendance_auditsCreateManyAttendance_logsInput[]
    skipDuplicates?: boolean
  }

  export type labsCreateWithoutAttendance_logsInput = {
    name: string
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesCreateNestedManyWithoutLabsInput
    provinces: provincesCreateNestedOneWithoutLabsInput
    programmes?: programmesCreateNestedManyWithoutLabsInput
    users?: usersCreateNestedManyWithoutLabsInput
    visitors?: visitorsCreateNestedManyWithoutLabsInput
  }

  export type labsUncheckedCreateWithoutAttendance_logsInput = {
    id?: number
    name: string
    province_id: number
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsUncheckedCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutLabsInput
    programmes?: programmesUncheckedCreateNestedManyWithoutLabsInput
    users?: usersUncheckedCreateNestedManyWithoutLabsInput
    visitors?: visitorsUncheckedCreateNestedManyWithoutLabsInput
  }

  export type labsCreateOrConnectWithoutAttendance_logsInput = {
    where: labsWhereUniqueInput
    create: XOR<labsCreateWithoutAttendance_logsInput, labsUncheckedCreateWithoutAttendance_logsInput>
  }

  export type usersCreateWithoutAttendance_logsInput = {
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    activity_logs?: activity_logsCreateNestedManyWithoutUsersInput
    announcements?: announcementsCreateNestedManyWithoutUsersInput
    assets?: assetsCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutUsersInput
    programmes?: programmesCreateNestedManyWithoutUsersInput
    labs?: labsCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutAttendance_logsInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id?: number | null
    active: boolean
    activity_logs?: activity_logsUncheckedCreateNestedManyWithoutUsersInput
    announcements?: announcementsUncheckedCreateNestedManyWithoutUsersInput
    assets?: assetsUncheckedCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutUsersInput
    programmes?: programmesUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutAttendance_logsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutAttendance_logsInput, usersUncheckedCreateWithoutAttendance_logsInput>
  }

  export type attendance_auditsUpsertWithWhereUniqueWithoutAttendance_logsInput = {
    where: attendance_auditsWhereUniqueInput
    update: XOR<attendance_auditsUpdateWithoutAttendance_logsInput, attendance_auditsUncheckedUpdateWithoutAttendance_logsInput>
    create: XOR<attendance_auditsCreateWithoutAttendance_logsInput, attendance_auditsUncheckedCreateWithoutAttendance_logsInput>
  }

  export type attendance_auditsUpdateWithWhereUniqueWithoutAttendance_logsInput = {
    where: attendance_auditsWhereUniqueInput
    data: XOR<attendance_auditsUpdateWithoutAttendance_logsInput, attendance_auditsUncheckedUpdateWithoutAttendance_logsInput>
  }

  export type attendance_auditsUpdateManyWithWhereWithoutAttendance_logsInput = {
    where: attendance_auditsScalarWhereInput
    data: XOR<attendance_auditsUpdateManyMutationInput, attendance_auditsUncheckedUpdateManyWithoutAttendance_logsInput>
  }

  export type attendance_auditsScalarWhereInput = {
    AND?: attendance_auditsScalarWhereInput | attendance_auditsScalarWhereInput[]
    OR?: attendance_auditsScalarWhereInput[]
    NOT?: attendance_auditsScalarWhereInput | attendance_auditsScalarWhereInput[]
    id?: IntFilter<"attendance_audits"> | number
    attendance_id?: IntFilter<"attendance_audits"> | number
    changed_by?: IntFilter<"attendance_audits"> | number
    old_values?: JsonNullableFilter<"attendance_audits">
    new_values?: JsonNullableFilter<"attendance_audits">
    timestamp?: DateTimeNullableFilter<"attendance_audits"> | Date | string | null
  }

  export type labsUpsertWithoutAttendance_logsInput = {
    update: XOR<labsUpdateWithoutAttendance_logsInput, labsUncheckedUpdateWithoutAttendance_logsInput>
    create: XOR<labsCreateWithoutAttendance_logsInput, labsUncheckedCreateWithoutAttendance_logsInput>
    where?: labsWhereInput
  }

  export type labsUpdateToOneWithWhereWithoutAttendance_logsInput = {
    where?: labsWhereInput
    data: XOR<labsUpdateWithoutAttendance_logsInput, labsUncheckedUpdateWithoutAttendance_logsInput>
  }

  export type labsUpdateWithoutAttendance_logsInput = {
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUpdateManyWithoutLabsNestedInput
    provinces?: provincesUpdateOneRequiredWithoutLabsNestedInput
    programmes?: programmesUpdateManyWithoutLabsNestedInput
    users?: usersUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUpdateManyWithoutLabsNestedInput
  }

  export type labsUncheckedUpdateWithoutAttendance_logsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    province_id?: IntFieldUpdateOperationsInput | number
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUncheckedUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutLabsNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutLabsNestedInput
    users?: usersUncheckedUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUncheckedUpdateManyWithoutLabsNestedInput
  }

  export type usersUpsertWithoutAttendance_logsInput = {
    update: XOR<usersUpdateWithoutAttendance_logsInput, usersUncheckedUpdateWithoutAttendance_logsInput>
    create: XOR<usersCreateWithoutAttendance_logsInput, usersUncheckedCreateWithoutAttendance_logsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutAttendance_logsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutAttendance_logsInput, usersUncheckedUpdateWithoutAttendance_logsInput>
  }

  export type usersUpdateWithoutAttendance_logsInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUpdateManyWithoutUsersNestedInput
    assets?: assetsUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutUsersNestedInput
    programmes?: programmesUpdateManyWithoutUsersNestedInput
    labs?: labsUpdateOneWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutAttendance_logsInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    assigned_lab_id?: NullableIntFieldUpdateOperationsInput | number | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUncheckedUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUncheckedUpdateManyWithoutUsersNestedInput
    assets?: assetsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutUsersNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type usersCreateWithoutEnquiriesInput = {
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    activity_logs?: activity_logsCreateNestedManyWithoutUsersInput
    announcements?: announcementsCreateNestedManyWithoutUsersInput
    assets?: assetsCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutUsersInput
    programmes?: programmesCreateNestedManyWithoutUsersInput
    labs?: labsCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutEnquiriesInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id?: number | null
    active: boolean
    activity_logs?: activity_logsUncheckedCreateNestedManyWithoutUsersInput
    announcements?: announcementsUncheckedCreateNestedManyWithoutUsersInput
    assets?: assetsUncheckedCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutUsersInput
    programmes?: programmesUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutEnquiriesInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutEnquiriesInput, usersUncheckedCreateWithoutEnquiriesInput>
  }

  export type labsCreateWithoutEnquiriesInput = {
    name: string
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutLabsInput
    provinces: provincesCreateNestedOneWithoutLabsInput
    programmes?: programmesCreateNestedManyWithoutLabsInput
    users?: usersCreateNestedManyWithoutLabsInput
    visitors?: visitorsCreateNestedManyWithoutLabsInput
  }

  export type labsUncheckedCreateWithoutEnquiriesInput = {
    id?: number
    name: string
    province_id: number
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsUncheckedCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutLabsInput
    programmes?: programmesUncheckedCreateNestedManyWithoutLabsInput
    users?: usersUncheckedCreateNestedManyWithoutLabsInput
    visitors?: visitorsUncheckedCreateNestedManyWithoutLabsInput
  }

  export type labsCreateOrConnectWithoutEnquiriesInput = {
    where: labsWhereUniqueInput
    create: XOR<labsCreateWithoutEnquiriesInput, labsUncheckedCreateWithoutEnquiriesInput>
  }

  export type usersUpsertWithoutEnquiriesInput = {
    update: XOR<usersUpdateWithoutEnquiriesInput, usersUncheckedUpdateWithoutEnquiriesInput>
    create: XOR<usersCreateWithoutEnquiriesInput, usersUncheckedCreateWithoutEnquiriesInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutEnquiriesInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutEnquiriesInput, usersUncheckedUpdateWithoutEnquiriesInput>
  }

  export type usersUpdateWithoutEnquiriesInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUpdateManyWithoutUsersNestedInput
    assets?: assetsUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutUsersNestedInput
    programmes?: programmesUpdateManyWithoutUsersNestedInput
    labs?: labsUpdateOneWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutEnquiriesInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    assigned_lab_id?: NullableIntFieldUpdateOperationsInput | number | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUncheckedUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUncheckedUpdateManyWithoutUsersNestedInput
    assets?: assetsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutUsersNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type labsUpsertWithoutEnquiriesInput = {
    update: XOR<labsUpdateWithoutEnquiriesInput, labsUncheckedUpdateWithoutEnquiriesInput>
    create: XOR<labsCreateWithoutEnquiriesInput, labsUncheckedCreateWithoutEnquiriesInput>
    where?: labsWhereInput
  }

  export type labsUpdateToOneWithWhereWithoutEnquiriesInput = {
    where?: labsWhereInput
    data: XOR<labsUpdateWithoutEnquiriesInput, labsUncheckedUpdateWithoutEnquiriesInput>
  }

  export type labsUpdateWithoutEnquiriesInput = {
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutLabsNestedInput
    provinces?: provincesUpdateOneRequiredWithoutLabsNestedInput
    programmes?: programmesUpdateManyWithoutLabsNestedInput
    users?: usersUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUpdateManyWithoutLabsNestedInput
  }

  export type labsUncheckedUpdateWithoutEnquiriesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    province_id?: IntFieldUpdateOperationsInput | number
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUncheckedUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutLabsNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutLabsNestedInput
    users?: usersUncheckedUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUncheckedUpdateManyWithoutLabsNestedInput
  }

  export type assetsCreateWithoutLabsInput = {
    asset_name: string
    category: string
    serial_number: string
    status: string
    fault_description?: string | null
    users: usersCreateNestedOneWithoutAssetsInput
  }

  export type assetsUncheckedCreateWithoutLabsInput = {
    id?: number
    asset_name: string
    category: string
    serial_number: string
    status: string
    created_by: number
    fault_description?: string | null
  }

  export type assetsCreateOrConnectWithoutLabsInput = {
    where: assetsWhereUniqueInput
    create: XOR<assetsCreateWithoutLabsInput, assetsUncheckedCreateWithoutLabsInput>
  }

  export type assetsCreateManyLabsInputEnvelope = {
    data: assetsCreateManyLabsInput | assetsCreateManyLabsInput[]
    skipDuplicates?: boolean
  }

  export type attendance_logsCreateWithoutLabsInput = {
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
    attendance_audits?: attendance_auditsCreateNestedManyWithoutAttendance_logsInput
    users: usersCreateNestedOneWithoutAttendance_logsInput
  }

  export type attendance_logsUncheckedCreateWithoutLabsInput = {
    id?: number
    user_id: number
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutAttendance_logsInput
  }

  export type attendance_logsCreateOrConnectWithoutLabsInput = {
    where: attendance_logsWhereUniqueInput
    create: XOR<attendance_logsCreateWithoutLabsInput, attendance_logsUncheckedCreateWithoutLabsInput>
  }

  export type attendance_logsCreateManyLabsInputEnvelope = {
    data: attendance_logsCreateManyLabsInput | attendance_logsCreateManyLabsInput[]
    skipDuplicates?: boolean
  }

  export type enquiriesCreateWithoutLabsInput = {
    tracking_number: string
    student_name: string
    student_number: string
    category: string
    description: string
    status: string
    resolution_note?: string | null
    escalated: boolean
    created_at?: Date | string | null
    escalation_reason?: string | null
    not_resolved_reason?: string | null
    assigned_by?: number | null
    closed_by?: number | null
    escalated_at?: Date | string | null
    assigned_at?: Date | string | null
    in_progress_at?: Date | string | null
    resolved_at?: Date | string | null
    closed_at?: Date | string | null
    users?: usersCreateNestedOneWithoutEnquiriesInput
  }

  export type enquiriesUncheckedCreateWithoutLabsInput = {
    id?: number
    tracking_number: string
    student_name: string
    student_number: string
    category: string
    description: string
    status: string
    resolution_note?: string | null
    assigned_to?: number | null
    escalated: boolean
    created_at?: Date | string | null
    escalation_reason?: string | null
    not_resolved_reason?: string | null
    assigned_by?: number | null
    closed_by?: number | null
    escalated_at?: Date | string | null
    assigned_at?: Date | string | null
    in_progress_at?: Date | string | null
    resolved_at?: Date | string | null
    closed_at?: Date | string | null
  }

  export type enquiriesCreateOrConnectWithoutLabsInput = {
    where: enquiriesWhereUniqueInput
    create: XOR<enquiriesCreateWithoutLabsInput, enquiriesUncheckedCreateWithoutLabsInput>
  }

  export type enquiriesCreateManyLabsInputEnvelope = {
    data: enquiriesCreateManyLabsInput | enquiriesCreateManyLabsInput[]
    skipDuplicates?: boolean
  }

  export type provincesCreateWithoutLabsInput = {
    name: string
  }

  export type provincesUncheckedCreateWithoutLabsInput = {
    id?: number
    name: string
  }

  export type provincesCreateOrConnectWithoutLabsInput = {
    where: provincesWhereUniqueInput
    create: XOR<provincesCreateWithoutLabsInput, provincesUncheckedCreateWithoutLabsInput>
  }

  export type programmesCreateWithoutLabsInput = {
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    created_at?: Date | string | null
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutProgrammesInput
    users: usersCreateNestedOneWithoutProgrammesInput
  }

  export type programmesUncheckedCreateWithoutLabsInput = {
    id?: number
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    created_by: number
    created_at?: Date | string | null
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutProgrammesInput
  }

  export type programmesCreateOrConnectWithoutLabsInput = {
    where: programmesWhereUniqueInput
    create: XOR<programmesCreateWithoutLabsInput, programmesUncheckedCreateWithoutLabsInput>
  }

  export type programmesCreateManyLabsInputEnvelope = {
    data: programmesCreateManyLabsInput | programmesCreateManyLabsInput[]
    skipDuplicates?: boolean
  }

  export type usersCreateWithoutLabsInput = {
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    activity_logs?: activity_logsCreateNestedManyWithoutUsersInput
    announcements?: announcementsCreateNestedManyWithoutUsersInput
    assets?: assetsCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutUsersInput
    programmes?: programmesCreateNestedManyWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutLabsInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    activity_logs?: activity_logsUncheckedCreateNestedManyWithoutUsersInput
    announcements?: announcementsUncheckedCreateNestedManyWithoutUsersInput
    assets?: assetsUncheckedCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutUsersInput
    programmes?: programmesUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutLabsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutLabsInput, usersUncheckedCreateWithoutLabsInput>
  }

  export type usersCreateManyLabsInputEnvelope = {
    data: usersCreateManyLabsInput | usersCreateManyLabsInput[]
    skipDuplicates?: boolean
  }

  export type visitorsCreateWithoutLabsInput = {
    visitor_name: string
    category: string
    purpose: string
    visit_date: Date | string
    student_number?: string | null
    cellphone_number?: string | null
    sace_number?: string | null
    id_number_encrypted?: string | null
  }

  export type visitorsUncheckedCreateWithoutLabsInput = {
    id?: number
    visitor_name: string
    category: string
    purpose: string
    visit_date: Date | string
    student_number?: string | null
    cellphone_number?: string | null
    sace_number?: string | null
    id_number_encrypted?: string | null
  }

  export type visitorsCreateOrConnectWithoutLabsInput = {
    where: visitorsWhereUniqueInput
    create: XOR<visitorsCreateWithoutLabsInput, visitorsUncheckedCreateWithoutLabsInput>
  }

  export type visitorsCreateManyLabsInputEnvelope = {
    data: visitorsCreateManyLabsInput | visitorsCreateManyLabsInput[]
    skipDuplicates?: boolean
  }

  export type assetsUpsertWithWhereUniqueWithoutLabsInput = {
    where: assetsWhereUniqueInput
    update: XOR<assetsUpdateWithoutLabsInput, assetsUncheckedUpdateWithoutLabsInput>
    create: XOR<assetsCreateWithoutLabsInput, assetsUncheckedCreateWithoutLabsInput>
  }

  export type assetsUpdateWithWhereUniqueWithoutLabsInput = {
    where: assetsWhereUniqueInput
    data: XOR<assetsUpdateWithoutLabsInput, assetsUncheckedUpdateWithoutLabsInput>
  }

  export type assetsUpdateManyWithWhereWithoutLabsInput = {
    where: assetsScalarWhereInput
    data: XOR<assetsUpdateManyMutationInput, assetsUncheckedUpdateManyWithoutLabsInput>
  }

  export type assetsScalarWhereInput = {
    AND?: assetsScalarWhereInput | assetsScalarWhereInput[]
    OR?: assetsScalarWhereInput[]
    NOT?: assetsScalarWhereInput | assetsScalarWhereInput[]
    id?: IntFilter<"assets"> | number
    asset_name?: StringFilter<"assets"> | string
    category?: StringFilter<"assets"> | string
    serial_number?: StringFilter<"assets"> | string
    status?: StringFilter<"assets"> | string
    lab_id?: IntFilter<"assets"> | number
    created_by?: IntFilter<"assets"> | number
    fault_description?: StringNullableFilter<"assets"> | string | null
  }

  export type attendance_logsUpsertWithWhereUniqueWithoutLabsInput = {
    where: attendance_logsWhereUniqueInput
    update: XOR<attendance_logsUpdateWithoutLabsInput, attendance_logsUncheckedUpdateWithoutLabsInput>
    create: XOR<attendance_logsCreateWithoutLabsInput, attendance_logsUncheckedCreateWithoutLabsInput>
  }

  export type attendance_logsUpdateWithWhereUniqueWithoutLabsInput = {
    where: attendance_logsWhereUniqueInput
    data: XOR<attendance_logsUpdateWithoutLabsInput, attendance_logsUncheckedUpdateWithoutLabsInput>
  }

  export type attendance_logsUpdateManyWithWhereWithoutLabsInput = {
    where: attendance_logsScalarWhereInput
    data: XOR<attendance_logsUpdateManyMutationInput, attendance_logsUncheckedUpdateManyWithoutLabsInput>
  }

  export type attendance_logsScalarWhereInput = {
    AND?: attendance_logsScalarWhereInput | attendance_logsScalarWhereInput[]
    OR?: attendance_logsScalarWhereInput[]
    NOT?: attendance_logsScalarWhereInput | attendance_logsScalarWhereInput[]
    id?: IntFilter<"attendance_logs"> | number
    user_id?: IntFilter<"attendance_logs"> | number
    lab_id?: IntFilter<"attendance_logs"> | number
    date?: DateTimeFilter<"attendance_logs"> | Date | string
    clock_in_time?: DateTimeNullableFilter<"attendance_logs"> | Date | string | null
    clock_out_time?: DateTimeNullableFilter<"attendance_logs"> | Date | string | null
    login_latitude?: FloatNullableFilter<"attendance_logs"> | number | null
    login_longitude?: FloatNullableFilter<"attendance_logs"> | number | null
    logout_latitude?: FloatNullableFilter<"attendance_logs"> | number | null
    logout_longitude?: FloatNullableFilter<"attendance_logs"> | number | null
    early_departure_reason?: StringNullableFilter<"attendance_logs"> | string | null
    created_at?: DateTimeNullableFilter<"attendance_logs"> | Date | string | null
  }

  export type enquiriesUpsertWithWhereUniqueWithoutLabsInput = {
    where: enquiriesWhereUniqueInput
    update: XOR<enquiriesUpdateWithoutLabsInput, enquiriesUncheckedUpdateWithoutLabsInput>
    create: XOR<enquiriesCreateWithoutLabsInput, enquiriesUncheckedCreateWithoutLabsInput>
  }

  export type enquiriesUpdateWithWhereUniqueWithoutLabsInput = {
    where: enquiriesWhereUniqueInput
    data: XOR<enquiriesUpdateWithoutLabsInput, enquiriesUncheckedUpdateWithoutLabsInput>
  }

  export type enquiriesUpdateManyWithWhereWithoutLabsInput = {
    where: enquiriesScalarWhereInput
    data: XOR<enquiriesUpdateManyMutationInput, enquiriesUncheckedUpdateManyWithoutLabsInput>
  }

  export type enquiriesScalarWhereInput = {
    AND?: enquiriesScalarWhereInput | enquiriesScalarWhereInput[]
    OR?: enquiriesScalarWhereInput[]
    NOT?: enquiriesScalarWhereInput | enquiriesScalarWhereInput[]
    id?: IntFilter<"enquiries"> | number
    tracking_number?: StringFilter<"enquiries"> | string
    student_name?: StringFilter<"enquiries"> | string
    student_number?: StringFilter<"enquiries"> | string
    category?: StringFilter<"enquiries"> | string
    description?: StringFilter<"enquiries"> | string
    status?: StringFilter<"enquiries"> | string
    resolution_note?: StringNullableFilter<"enquiries"> | string | null
    lab_id?: IntFilter<"enquiries"> | number
    assigned_to?: IntNullableFilter<"enquiries"> | number | null
    escalated?: BoolFilter<"enquiries"> | boolean
    created_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    escalation_reason?: StringNullableFilter<"enquiries"> | string | null
    not_resolved_reason?: StringNullableFilter<"enquiries"> | string | null
    assigned_by?: IntNullableFilter<"enquiries"> | number | null
    closed_by?: IntNullableFilter<"enquiries"> | number | null
    escalated_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    assigned_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    in_progress_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    resolved_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
    closed_at?: DateTimeNullableFilter<"enquiries"> | Date | string | null
  }

  export type provincesUpsertWithoutLabsInput = {
    update: XOR<provincesUpdateWithoutLabsInput, provincesUncheckedUpdateWithoutLabsInput>
    create: XOR<provincesCreateWithoutLabsInput, provincesUncheckedCreateWithoutLabsInput>
    where?: provincesWhereInput
  }

  export type provincesUpdateToOneWithWhereWithoutLabsInput = {
    where?: provincesWhereInput
    data: XOR<provincesUpdateWithoutLabsInput, provincesUncheckedUpdateWithoutLabsInput>
  }

  export type provincesUpdateWithoutLabsInput = {
    name?: StringFieldUpdateOperationsInput | string
  }

  export type provincesUncheckedUpdateWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
  }

  export type programmesUpsertWithWhereUniqueWithoutLabsInput = {
    where: programmesWhereUniqueInput
    update: XOR<programmesUpdateWithoutLabsInput, programmesUncheckedUpdateWithoutLabsInput>
    create: XOR<programmesCreateWithoutLabsInput, programmesUncheckedCreateWithoutLabsInput>
  }

  export type programmesUpdateWithWhereUniqueWithoutLabsInput = {
    where: programmesWhereUniqueInput
    data: XOR<programmesUpdateWithoutLabsInput, programmesUncheckedUpdateWithoutLabsInput>
  }

  export type programmesUpdateManyWithWhereWithoutLabsInput = {
    where: programmesScalarWhereInput
    data: XOR<programmesUpdateManyMutationInput, programmesUncheckedUpdateManyWithoutLabsInput>
  }

  export type programmesScalarWhereInput = {
    AND?: programmesScalarWhereInput | programmesScalarWhereInput[]
    OR?: programmesScalarWhereInput[]
    NOT?: programmesScalarWhereInput | programmesScalarWhereInput[]
    id?: IntFilter<"programmes"> | number
    title?: StringFilter<"programmes"> | string
    objective?: StringFilter<"programmes"> | string
    target_audience?: StringFilter<"programmes"> | string
    attendance_count?: IntFilter<"programmes"> | number
    activities_done?: StringFilter<"programmes"> | string
    date?: DateTimeFilter<"programmes"> | Date | string
    start_time?: DateTimeFilter<"programmes"> | Date | string
    end_time?: DateTimeFilter<"programmes"> | Date | string
    lab_id?: IntFilter<"programmes"> | number
    created_by?: IntFilter<"programmes"> | number
    created_at?: DateTimeNullableFilter<"programmes"> | Date | string | null
  }

  export type usersUpsertWithWhereUniqueWithoutLabsInput = {
    where: usersWhereUniqueInput
    update: XOR<usersUpdateWithoutLabsInput, usersUncheckedUpdateWithoutLabsInput>
    create: XOR<usersCreateWithoutLabsInput, usersUncheckedCreateWithoutLabsInput>
  }

  export type usersUpdateWithWhereUniqueWithoutLabsInput = {
    where: usersWhereUniqueInput
    data: XOR<usersUpdateWithoutLabsInput, usersUncheckedUpdateWithoutLabsInput>
  }

  export type usersUpdateManyWithWhereWithoutLabsInput = {
    where: usersScalarWhereInput
    data: XOR<usersUpdateManyMutationInput, usersUncheckedUpdateManyWithoutLabsInput>
  }

  export type usersScalarWhereInput = {
    AND?: usersScalarWhereInput | usersScalarWhereInput[]
    OR?: usersScalarWhereInput[]
    NOT?: usersScalarWhereInput | usersScalarWhereInput[]
    id?: IntFilter<"users"> | number
    full_name?: StringFilter<"users"> | string
    staff_number?: StringNullableFilter<"users"> | string | null
    email?: StringFilter<"users"> | string
    password_hash?: StringFilter<"users"> | string
    role?: StringFilter<"users"> | string
    assigned_lab_id?: IntNullableFilter<"users"> | number | null
    active?: BoolFilter<"users"> | boolean
  }

  export type visitorsUpsertWithWhereUniqueWithoutLabsInput = {
    where: visitorsWhereUniqueInput
    update: XOR<visitorsUpdateWithoutLabsInput, visitorsUncheckedUpdateWithoutLabsInput>
    create: XOR<visitorsCreateWithoutLabsInput, visitorsUncheckedCreateWithoutLabsInput>
  }

  export type visitorsUpdateWithWhereUniqueWithoutLabsInput = {
    where: visitorsWhereUniqueInput
    data: XOR<visitorsUpdateWithoutLabsInput, visitorsUncheckedUpdateWithoutLabsInput>
  }

  export type visitorsUpdateManyWithWhereWithoutLabsInput = {
    where: visitorsScalarWhereInput
    data: XOR<visitorsUpdateManyMutationInput, visitorsUncheckedUpdateManyWithoutLabsInput>
  }

  export type visitorsScalarWhereInput = {
    AND?: visitorsScalarWhereInput | visitorsScalarWhereInput[]
    OR?: visitorsScalarWhereInput[]
    NOT?: visitorsScalarWhereInput | visitorsScalarWhereInput[]
    id?: IntFilter<"visitors"> | number
    visitor_name?: StringFilter<"visitors"> | string
    category?: StringFilter<"visitors"> | string
    purpose?: StringFilter<"visitors"> | string
    visit_date?: DateTimeFilter<"visitors"> | Date | string
    lab_id?: IntFilter<"visitors"> | number
    student_number?: StringNullableFilter<"visitors"> | string | null
    cellphone_number?: StringNullableFilter<"visitors"> | string | null
    sace_number?: StringNullableFilter<"visitors"> | string | null
    id_number_encrypted?: StringNullableFilter<"visitors"> | string | null
  }

  export type programmesCreateWithoutProgramme_facilitatorsInput = {
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    created_at?: Date | string | null
    users: usersCreateNestedOneWithoutProgrammesInput
    labs: labsCreateNestedOneWithoutProgrammesInput
  }

  export type programmesUncheckedCreateWithoutProgramme_facilitatorsInput = {
    id?: number
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    lab_id: number
    created_by: number
    created_at?: Date | string | null
  }

  export type programmesCreateOrConnectWithoutProgramme_facilitatorsInput = {
    where: programmesWhereUniqueInput
    create: XOR<programmesCreateWithoutProgramme_facilitatorsInput, programmesUncheckedCreateWithoutProgramme_facilitatorsInput>
  }

  export type usersCreateWithoutProgramme_facilitatorsInput = {
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    activity_logs?: activity_logsCreateNestedManyWithoutUsersInput
    announcements?: announcementsCreateNestedManyWithoutUsersInput
    assets?: assetsCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesCreateNestedManyWithoutUsersInput
    programmes?: programmesCreateNestedManyWithoutUsersInput
    labs?: labsCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutProgramme_facilitatorsInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id?: number | null
    active: boolean
    activity_logs?: activity_logsUncheckedCreateNestedManyWithoutUsersInput
    announcements?: announcementsUncheckedCreateNestedManyWithoutUsersInput
    assets?: assetsUncheckedCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutUsersInput
    programmes?: programmesUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutProgramme_facilitatorsInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutProgramme_facilitatorsInput, usersUncheckedCreateWithoutProgramme_facilitatorsInput>
  }

  export type programmesUpsertWithoutProgramme_facilitatorsInput = {
    update: XOR<programmesUpdateWithoutProgramme_facilitatorsInput, programmesUncheckedUpdateWithoutProgramme_facilitatorsInput>
    create: XOR<programmesCreateWithoutProgramme_facilitatorsInput, programmesUncheckedCreateWithoutProgramme_facilitatorsInput>
    where?: programmesWhereInput
  }

  export type programmesUpdateToOneWithWhereWithoutProgramme_facilitatorsInput = {
    where?: programmesWhereInput
    data: XOR<programmesUpdateWithoutProgramme_facilitatorsInput, programmesUncheckedUpdateWithoutProgramme_facilitatorsInput>
  }

  export type programmesUpdateWithoutProgramme_facilitatorsInput = {
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    users?: usersUpdateOneRequiredWithoutProgrammesNestedInput
    labs?: labsUpdateOneRequiredWithoutProgrammesNestedInput
  }

  export type programmesUncheckedUpdateWithoutProgramme_facilitatorsInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    lab_id?: IntFieldUpdateOperationsInput | number
    created_by?: IntFieldUpdateOperationsInput | number
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type usersUpsertWithoutProgramme_facilitatorsInput = {
    update: XOR<usersUpdateWithoutProgramme_facilitatorsInput, usersUncheckedUpdateWithoutProgramme_facilitatorsInput>
    create: XOR<usersCreateWithoutProgramme_facilitatorsInput, usersUncheckedCreateWithoutProgramme_facilitatorsInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutProgramme_facilitatorsInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutProgramme_facilitatorsInput, usersUncheckedUpdateWithoutProgramme_facilitatorsInput>
  }

  export type usersUpdateWithoutProgramme_facilitatorsInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUpdateManyWithoutUsersNestedInput
    assets?: assetsUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUpdateManyWithoutUsersNestedInput
    programmes?: programmesUpdateManyWithoutUsersNestedInput
    labs?: labsUpdateOneWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutProgramme_facilitatorsInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    assigned_lab_id?: NullableIntFieldUpdateOperationsInput | number | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUncheckedUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUncheckedUpdateManyWithoutUsersNestedInput
    assets?: assetsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutUsersNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type programme_facilitatorsCreateWithoutProgrammesInput = {
    users: usersCreateNestedOneWithoutProgramme_facilitatorsInput
  }

  export type programme_facilitatorsUncheckedCreateWithoutProgrammesInput = {
    user_id: number
  }

  export type programme_facilitatorsCreateOrConnectWithoutProgrammesInput = {
    where: programme_facilitatorsWhereUniqueInput
    create: XOR<programme_facilitatorsCreateWithoutProgrammesInput, programme_facilitatorsUncheckedCreateWithoutProgrammesInput>
  }

  export type programme_facilitatorsCreateManyProgrammesInputEnvelope = {
    data: programme_facilitatorsCreateManyProgrammesInput | programme_facilitatorsCreateManyProgrammesInput[]
    skipDuplicates?: boolean
  }

  export type usersCreateWithoutProgrammesInput = {
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
    activity_logs?: activity_logsCreateNestedManyWithoutUsersInput
    announcements?: announcementsCreateNestedManyWithoutUsersInput
    assets?: assetsCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutUsersInput
    labs?: labsCreateNestedOneWithoutUsersInput
  }

  export type usersUncheckedCreateWithoutProgrammesInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    assigned_lab_id?: number | null
    active: boolean
    activity_logs?: activity_logsUncheckedCreateNestedManyWithoutUsersInput
    announcements?: announcementsUncheckedCreateNestedManyWithoutUsersInput
    assets?: assetsUncheckedCreateNestedManyWithoutUsersInput
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutUsersInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutUsersInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutUsersInput
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutUsersInput
  }

  export type usersCreateOrConnectWithoutProgrammesInput = {
    where: usersWhereUniqueInput
    create: XOR<usersCreateWithoutProgrammesInput, usersUncheckedCreateWithoutProgrammesInput>
  }

  export type labsCreateWithoutProgrammesInput = {
    name: string
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesCreateNestedManyWithoutLabsInput
    provinces: provincesCreateNestedOneWithoutLabsInput
    users?: usersCreateNestedManyWithoutLabsInput
    visitors?: visitorsCreateNestedManyWithoutLabsInput
  }

  export type labsUncheckedCreateWithoutProgrammesInput = {
    id?: number
    name: string
    province_id: number
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsUncheckedCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutLabsInput
    users?: usersUncheckedCreateNestedManyWithoutLabsInput
    visitors?: visitorsUncheckedCreateNestedManyWithoutLabsInput
  }

  export type labsCreateOrConnectWithoutProgrammesInput = {
    where: labsWhereUniqueInput
    create: XOR<labsCreateWithoutProgrammesInput, labsUncheckedCreateWithoutProgrammesInput>
  }

  export type programme_facilitatorsUpsertWithWhereUniqueWithoutProgrammesInput = {
    where: programme_facilitatorsWhereUniqueInput
    update: XOR<programme_facilitatorsUpdateWithoutProgrammesInput, programme_facilitatorsUncheckedUpdateWithoutProgrammesInput>
    create: XOR<programme_facilitatorsCreateWithoutProgrammesInput, programme_facilitatorsUncheckedCreateWithoutProgrammesInput>
  }

  export type programme_facilitatorsUpdateWithWhereUniqueWithoutProgrammesInput = {
    where: programme_facilitatorsWhereUniqueInput
    data: XOR<programme_facilitatorsUpdateWithoutProgrammesInput, programme_facilitatorsUncheckedUpdateWithoutProgrammesInput>
  }

  export type programme_facilitatorsUpdateManyWithWhereWithoutProgrammesInput = {
    where: programme_facilitatorsScalarWhereInput
    data: XOR<programme_facilitatorsUpdateManyMutationInput, programme_facilitatorsUncheckedUpdateManyWithoutProgrammesInput>
  }

  export type programme_facilitatorsScalarWhereInput = {
    AND?: programme_facilitatorsScalarWhereInput | programme_facilitatorsScalarWhereInput[]
    OR?: programme_facilitatorsScalarWhereInput[]
    NOT?: programme_facilitatorsScalarWhereInput | programme_facilitatorsScalarWhereInput[]
    programme_id?: IntFilter<"programme_facilitators"> | number
    user_id?: IntFilter<"programme_facilitators"> | number
  }

  export type usersUpsertWithoutProgrammesInput = {
    update: XOR<usersUpdateWithoutProgrammesInput, usersUncheckedUpdateWithoutProgrammesInput>
    create: XOR<usersCreateWithoutProgrammesInput, usersUncheckedCreateWithoutProgrammesInput>
    where?: usersWhereInput
  }

  export type usersUpdateToOneWithWhereWithoutProgrammesInput = {
    where?: usersWhereInput
    data: XOR<usersUpdateWithoutProgrammesInput, usersUncheckedUpdateWithoutProgrammesInput>
  }

  export type usersUpdateWithoutProgrammesInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUpdateManyWithoutUsersNestedInput
    assets?: assetsUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutUsersNestedInput
    labs?: labsUpdateOneWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutProgrammesInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    assigned_lab_id?: NullableIntFieldUpdateOperationsInput | number | null
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUncheckedUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUncheckedUpdateManyWithoutUsersNestedInput
    assets?: assetsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type labsUpsertWithoutProgrammesInput = {
    update: XOR<labsUpdateWithoutProgrammesInput, labsUncheckedUpdateWithoutProgrammesInput>
    create: XOR<labsCreateWithoutProgrammesInput, labsUncheckedCreateWithoutProgrammesInput>
    where?: labsWhereInput
  }

  export type labsUpdateToOneWithWhereWithoutProgrammesInput = {
    where?: labsWhereInput
    data: XOR<labsUpdateWithoutProgrammesInput, labsUncheckedUpdateWithoutProgrammesInput>
  }

  export type labsUpdateWithoutProgrammesInput = {
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUpdateManyWithoutLabsNestedInput
    provinces?: provincesUpdateOneRequiredWithoutLabsNestedInput
    users?: usersUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUpdateManyWithoutLabsNestedInput
  }

  export type labsUncheckedUpdateWithoutProgrammesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    province_id?: IntFieldUpdateOperationsInput | number
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUncheckedUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutLabsNestedInput
    users?: usersUncheckedUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUncheckedUpdateManyWithoutLabsNestedInput
  }

  export type labsCreateWithoutProvincesInput = {
    name: string
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesCreateNestedManyWithoutLabsInput
    programmes?: programmesCreateNestedManyWithoutLabsInput
    users?: usersCreateNestedManyWithoutLabsInput
    visitors?: visitorsCreateNestedManyWithoutLabsInput
  }

  export type labsUncheckedCreateWithoutProvincesInput = {
    id?: number
    name: string
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsUncheckedCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutLabsInput
    programmes?: programmesUncheckedCreateNestedManyWithoutLabsInput
    users?: usersUncheckedCreateNestedManyWithoutLabsInput
    visitors?: visitorsUncheckedCreateNestedManyWithoutLabsInput
  }

  export type labsCreateOrConnectWithoutProvincesInput = {
    where: labsWhereUniqueInput
    create: XOR<labsCreateWithoutProvincesInput, labsUncheckedCreateWithoutProvincesInput>
  }

  export type labsCreateManyProvincesInputEnvelope = {
    data: labsCreateManyProvincesInput | labsCreateManyProvincesInput[]
    skipDuplicates?: boolean
  }

  export type labsUpsertWithWhereUniqueWithoutProvincesInput = {
    where: labsWhereUniqueInput
    update: XOR<labsUpdateWithoutProvincesInput, labsUncheckedUpdateWithoutProvincesInput>
    create: XOR<labsCreateWithoutProvincesInput, labsUncheckedCreateWithoutProvincesInput>
  }

  export type labsUpdateWithWhereUniqueWithoutProvincesInput = {
    where: labsWhereUniqueInput
    data: XOR<labsUpdateWithoutProvincesInput, labsUncheckedUpdateWithoutProvincesInput>
  }

  export type labsUpdateManyWithWhereWithoutProvincesInput = {
    where: labsScalarWhereInput
    data: XOR<labsUpdateManyMutationInput, labsUncheckedUpdateManyWithoutProvincesInput>
  }

  export type labsScalarWhereInput = {
    AND?: labsScalarWhereInput | labsScalarWhereInput[]
    OR?: labsScalarWhereInput[]
    NOT?: labsScalarWhereInput | labsScalarWhereInput[]
    id?: IntFilter<"labs"> | number
    name?: StringFilter<"labs"> | string
    province_id?: IntFilter<"labs"> | number
    latitude?: FloatFilter<"labs"> | number
    longitude?: FloatFilter<"labs"> | number
    radius_meters?: FloatFilter<"labs"> | number
  }

  export type activity_logsCreateWithoutUsersInput = {
    actor_name: string
    actor_role: string
    action: string
    entity_type: string
    entity_id?: number | null
    entity_label?: string | null
    timestamp: Date | string
  }

  export type activity_logsUncheckedCreateWithoutUsersInput = {
    id?: number
    actor_name: string
    actor_role: string
    action: string
    entity_type: string
    entity_id?: number | null
    entity_label?: string | null
    timestamp: Date | string
  }

  export type activity_logsCreateOrConnectWithoutUsersInput = {
    where: activity_logsWhereUniqueInput
    create: XOR<activity_logsCreateWithoutUsersInput, activity_logsUncheckedCreateWithoutUsersInput>
  }

  export type activity_logsCreateManyUsersInputEnvelope = {
    data: activity_logsCreateManyUsersInput | activity_logsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type announcementsCreateWithoutUsersInput = {
    title: string
    message: string
    poster_filename?: string | null
    created_at?: Date | string | null
    expiry_date: Date | string
  }

  export type announcementsUncheckedCreateWithoutUsersInput = {
    id?: number
    title: string
    message: string
    poster_filename?: string | null
    created_at?: Date | string | null
    expiry_date: Date | string
  }

  export type announcementsCreateOrConnectWithoutUsersInput = {
    where: announcementsWhereUniqueInput
    create: XOR<announcementsCreateWithoutUsersInput, announcementsUncheckedCreateWithoutUsersInput>
  }

  export type announcementsCreateManyUsersInputEnvelope = {
    data: announcementsCreateManyUsersInput | announcementsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type assetsCreateWithoutUsersInput = {
    asset_name: string
    category: string
    serial_number: string
    status: string
    fault_description?: string | null
    labs: labsCreateNestedOneWithoutAssetsInput
  }

  export type assetsUncheckedCreateWithoutUsersInput = {
    id?: number
    asset_name: string
    category: string
    serial_number: string
    status: string
    lab_id: number
    fault_description?: string | null
  }

  export type assetsCreateOrConnectWithoutUsersInput = {
    where: assetsWhereUniqueInput
    create: XOR<assetsCreateWithoutUsersInput, assetsUncheckedCreateWithoutUsersInput>
  }

  export type assetsCreateManyUsersInputEnvelope = {
    data: assetsCreateManyUsersInput | assetsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type attendance_auditsCreateWithoutUsersInput = {
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string | null
    attendance_logs: attendance_logsCreateNestedOneWithoutAttendance_auditsInput
  }

  export type attendance_auditsUncheckedCreateWithoutUsersInput = {
    id?: number
    attendance_id: number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string | null
  }

  export type attendance_auditsCreateOrConnectWithoutUsersInput = {
    where: attendance_auditsWhereUniqueInput
    create: XOR<attendance_auditsCreateWithoutUsersInput, attendance_auditsUncheckedCreateWithoutUsersInput>
  }

  export type attendance_auditsCreateManyUsersInputEnvelope = {
    data: attendance_auditsCreateManyUsersInput | attendance_auditsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type attendance_logsCreateWithoutUsersInput = {
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
    attendance_audits?: attendance_auditsCreateNestedManyWithoutAttendance_logsInput
    labs: labsCreateNestedOneWithoutAttendance_logsInput
  }

  export type attendance_logsUncheckedCreateWithoutUsersInput = {
    id?: number
    lab_id: number
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
    attendance_audits?: attendance_auditsUncheckedCreateNestedManyWithoutAttendance_logsInput
  }

  export type attendance_logsCreateOrConnectWithoutUsersInput = {
    where: attendance_logsWhereUniqueInput
    create: XOR<attendance_logsCreateWithoutUsersInput, attendance_logsUncheckedCreateWithoutUsersInput>
  }

  export type attendance_logsCreateManyUsersInputEnvelope = {
    data: attendance_logsCreateManyUsersInput | attendance_logsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type enquiriesCreateWithoutUsersInput = {
    tracking_number: string
    student_name: string
    student_number: string
    category: string
    description: string
    status: string
    resolution_note?: string | null
    escalated: boolean
    created_at?: Date | string | null
    escalation_reason?: string | null
    not_resolved_reason?: string | null
    assigned_by?: number | null
    closed_by?: number | null
    escalated_at?: Date | string | null
    assigned_at?: Date | string | null
    in_progress_at?: Date | string | null
    resolved_at?: Date | string | null
    closed_at?: Date | string | null
    labs: labsCreateNestedOneWithoutEnquiriesInput
  }

  export type enquiriesUncheckedCreateWithoutUsersInput = {
    id?: number
    tracking_number: string
    student_name: string
    student_number: string
    category: string
    description: string
    status: string
    resolution_note?: string | null
    lab_id: number
    escalated: boolean
    created_at?: Date | string | null
    escalation_reason?: string | null
    not_resolved_reason?: string | null
    assigned_by?: number | null
    closed_by?: number | null
    escalated_at?: Date | string | null
    assigned_at?: Date | string | null
    in_progress_at?: Date | string | null
    resolved_at?: Date | string | null
    closed_at?: Date | string | null
  }

  export type enquiriesCreateOrConnectWithoutUsersInput = {
    where: enquiriesWhereUniqueInput
    create: XOR<enquiriesCreateWithoutUsersInput, enquiriesUncheckedCreateWithoutUsersInput>
  }

  export type enquiriesCreateManyUsersInputEnvelope = {
    data: enquiriesCreateManyUsersInput | enquiriesCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type programme_facilitatorsCreateWithoutUsersInput = {
    programmes: programmesCreateNestedOneWithoutProgramme_facilitatorsInput
  }

  export type programme_facilitatorsUncheckedCreateWithoutUsersInput = {
    programme_id: number
  }

  export type programme_facilitatorsCreateOrConnectWithoutUsersInput = {
    where: programme_facilitatorsWhereUniqueInput
    create: XOR<programme_facilitatorsCreateWithoutUsersInput, programme_facilitatorsUncheckedCreateWithoutUsersInput>
  }

  export type programme_facilitatorsCreateManyUsersInputEnvelope = {
    data: programme_facilitatorsCreateManyUsersInput | programme_facilitatorsCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type programmesCreateWithoutUsersInput = {
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    created_at?: Date | string | null
    programme_facilitators?: programme_facilitatorsCreateNestedManyWithoutProgrammesInput
    labs: labsCreateNestedOneWithoutProgrammesInput
  }

  export type programmesUncheckedCreateWithoutUsersInput = {
    id?: number
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    lab_id: number
    created_at?: Date | string | null
    programme_facilitators?: programme_facilitatorsUncheckedCreateNestedManyWithoutProgrammesInput
  }

  export type programmesCreateOrConnectWithoutUsersInput = {
    where: programmesWhereUniqueInput
    create: XOR<programmesCreateWithoutUsersInput, programmesUncheckedCreateWithoutUsersInput>
  }

  export type programmesCreateManyUsersInputEnvelope = {
    data: programmesCreateManyUsersInput | programmesCreateManyUsersInput[]
    skipDuplicates?: boolean
  }

  export type labsCreateWithoutUsersInput = {
    name: string
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesCreateNestedManyWithoutLabsInput
    provinces: provincesCreateNestedOneWithoutLabsInput
    programmes?: programmesCreateNestedManyWithoutLabsInput
    visitors?: visitorsCreateNestedManyWithoutLabsInput
  }

  export type labsUncheckedCreateWithoutUsersInput = {
    id?: number
    name: string
    province_id: number
    latitude: number
    longitude: number
    radius_meters: number
    assets?: assetsUncheckedCreateNestedManyWithoutLabsInput
    attendance_logs?: attendance_logsUncheckedCreateNestedManyWithoutLabsInput
    enquiries?: enquiriesUncheckedCreateNestedManyWithoutLabsInput
    programmes?: programmesUncheckedCreateNestedManyWithoutLabsInput
    visitors?: visitorsUncheckedCreateNestedManyWithoutLabsInput
  }

  export type labsCreateOrConnectWithoutUsersInput = {
    where: labsWhereUniqueInput
    create: XOR<labsCreateWithoutUsersInput, labsUncheckedCreateWithoutUsersInput>
  }

  export type activity_logsUpsertWithWhereUniqueWithoutUsersInput = {
    where: activity_logsWhereUniqueInput
    update: XOR<activity_logsUpdateWithoutUsersInput, activity_logsUncheckedUpdateWithoutUsersInput>
    create: XOR<activity_logsCreateWithoutUsersInput, activity_logsUncheckedCreateWithoutUsersInput>
  }

  export type activity_logsUpdateWithWhereUniqueWithoutUsersInput = {
    where: activity_logsWhereUniqueInput
    data: XOR<activity_logsUpdateWithoutUsersInput, activity_logsUncheckedUpdateWithoutUsersInput>
  }

  export type activity_logsUpdateManyWithWhereWithoutUsersInput = {
    where: activity_logsScalarWhereInput
    data: XOR<activity_logsUpdateManyMutationInput, activity_logsUncheckedUpdateManyWithoutUsersInput>
  }

  export type activity_logsScalarWhereInput = {
    AND?: activity_logsScalarWhereInput | activity_logsScalarWhereInput[]
    OR?: activity_logsScalarWhereInput[]
    NOT?: activity_logsScalarWhereInput | activity_logsScalarWhereInput[]
    id?: IntFilter<"activity_logs"> | number
    user_id?: IntNullableFilter<"activity_logs"> | number | null
    actor_name?: StringFilter<"activity_logs"> | string
    actor_role?: StringFilter<"activity_logs"> | string
    action?: StringFilter<"activity_logs"> | string
    entity_type?: StringFilter<"activity_logs"> | string
    entity_id?: IntNullableFilter<"activity_logs"> | number | null
    entity_label?: StringNullableFilter<"activity_logs"> | string | null
    timestamp?: DateTimeFilter<"activity_logs"> | Date | string
  }

  export type announcementsUpsertWithWhereUniqueWithoutUsersInput = {
    where: announcementsWhereUniqueInput
    update: XOR<announcementsUpdateWithoutUsersInput, announcementsUncheckedUpdateWithoutUsersInput>
    create: XOR<announcementsCreateWithoutUsersInput, announcementsUncheckedCreateWithoutUsersInput>
  }

  export type announcementsUpdateWithWhereUniqueWithoutUsersInput = {
    where: announcementsWhereUniqueInput
    data: XOR<announcementsUpdateWithoutUsersInput, announcementsUncheckedUpdateWithoutUsersInput>
  }

  export type announcementsUpdateManyWithWhereWithoutUsersInput = {
    where: announcementsScalarWhereInput
    data: XOR<announcementsUpdateManyMutationInput, announcementsUncheckedUpdateManyWithoutUsersInput>
  }

  export type announcementsScalarWhereInput = {
    AND?: announcementsScalarWhereInput | announcementsScalarWhereInput[]
    OR?: announcementsScalarWhereInput[]
    NOT?: announcementsScalarWhereInput | announcementsScalarWhereInput[]
    id?: IntFilter<"announcements"> | number
    title?: StringFilter<"announcements"> | string
    message?: StringFilter<"announcements"> | string
    poster_filename?: StringNullableFilter<"announcements"> | string | null
    created_by?: IntFilter<"announcements"> | number
    created_at?: DateTimeNullableFilter<"announcements"> | Date | string | null
    expiry_date?: DateTimeFilter<"announcements"> | Date | string
  }

  export type assetsUpsertWithWhereUniqueWithoutUsersInput = {
    where: assetsWhereUniqueInput
    update: XOR<assetsUpdateWithoutUsersInput, assetsUncheckedUpdateWithoutUsersInput>
    create: XOR<assetsCreateWithoutUsersInput, assetsUncheckedCreateWithoutUsersInput>
  }

  export type assetsUpdateWithWhereUniqueWithoutUsersInput = {
    where: assetsWhereUniqueInput
    data: XOR<assetsUpdateWithoutUsersInput, assetsUncheckedUpdateWithoutUsersInput>
  }

  export type assetsUpdateManyWithWhereWithoutUsersInput = {
    where: assetsScalarWhereInput
    data: XOR<assetsUpdateManyMutationInput, assetsUncheckedUpdateManyWithoutUsersInput>
  }

  export type attendance_auditsUpsertWithWhereUniqueWithoutUsersInput = {
    where: attendance_auditsWhereUniqueInput
    update: XOR<attendance_auditsUpdateWithoutUsersInput, attendance_auditsUncheckedUpdateWithoutUsersInput>
    create: XOR<attendance_auditsCreateWithoutUsersInput, attendance_auditsUncheckedCreateWithoutUsersInput>
  }

  export type attendance_auditsUpdateWithWhereUniqueWithoutUsersInput = {
    where: attendance_auditsWhereUniqueInput
    data: XOR<attendance_auditsUpdateWithoutUsersInput, attendance_auditsUncheckedUpdateWithoutUsersInput>
  }

  export type attendance_auditsUpdateManyWithWhereWithoutUsersInput = {
    where: attendance_auditsScalarWhereInput
    data: XOR<attendance_auditsUpdateManyMutationInput, attendance_auditsUncheckedUpdateManyWithoutUsersInput>
  }

  export type attendance_logsUpsertWithWhereUniqueWithoutUsersInput = {
    where: attendance_logsWhereUniqueInput
    update: XOR<attendance_logsUpdateWithoutUsersInput, attendance_logsUncheckedUpdateWithoutUsersInput>
    create: XOR<attendance_logsCreateWithoutUsersInput, attendance_logsUncheckedCreateWithoutUsersInput>
  }

  export type attendance_logsUpdateWithWhereUniqueWithoutUsersInput = {
    where: attendance_logsWhereUniqueInput
    data: XOR<attendance_logsUpdateWithoutUsersInput, attendance_logsUncheckedUpdateWithoutUsersInput>
  }

  export type attendance_logsUpdateManyWithWhereWithoutUsersInput = {
    where: attendance_logsScalarWhereInput
    data: XOR<attendance_logsUpdateManyMutationInput, attendance_logsUncheckedUpdateManyWithoutUsersInput>
  }

  export type enquiriesUpsertWithWhereUniqueWithoutUsersInput = {
    where: enquiriesWhereUniqueInput
    update: XOR<enquiriesUpdateWithoutUsersInput, enquiriesUncheckedUpdateWithoutUsersInput>
    create: XOR<enquiriesCreateWithoutUsersInput, enquiriesUncheckedCreateWithoutUsersInput>
  }

  export type enquiriesUpdateWithWhereUniqueWithoutUsersInput = {
    where: enquiriesWhereUniqueInput
    data: XOR<enquiriesUpdateWithoutUsersInput, enquiriesUncheckedUpdateWithoutUsersInput>
  }

  export type enquiriesUpdateManyWithWhereWithoutUsersInput = {
    where: enquiriesScalarWhereInput
    data: XOR<enquiriesUpdateManyMutationInput, enquiriesUncheckedUpdateManyWithoutUsersInput>
  }

  export type programme_facilitatorsUpsertWithWhereUniqueWithoutUsersInput = {
    where: programme_facilitatorsWhereUniqueInput
    update: XOR<programme_facilitatorsUpdateWithoutUsersInput, programme_facilitatorsUncheckedUpdateWithoutUsersInput>
    create: XOR<programme_facilitatorsCreateWithoutUsersInput, programme_facilitatorsUncheckedCreateWithoutUsersInput>
  }

  export type programme_facilitatorsUpdateWithWhereUniqueWithoutUsersInput = {
    where: programme_facilitatorsWhereUniqueInput
    data: XOR<programme_facilitatorsUpdateWithoutUsersInput, programme_facilitatorsUncheckedUpdateWithoutUsersInput>
  }

  export type programme_facilitatorsUpdateManyWithWhereWithoutUsersInput = {
    where: programme_facilitatorsScalarWhereInput
    data: XOR<programme_facilitatorsUpdateManyMutationInput, programme_facilitatorsUncheckedUpdateManyWithoutUsersInput>
  }

  export type programmesUpsertWithWhereUniqueWithoutUsersInput = {
    where: programmesWhereUniqueInput
    update: XOR<programmesUpdateWithoutUsersInput, programmesUncheckedUpdateWithoutUsersInput>
    create: XOR<programmesCreateWithoutUsersInput, programmesUncheckedCreateWithoutUsersInput>
  }

  export type programmesUpdateWithWhereUniqueWithoutUsersInput = {
    where: programmesWhereUniqueInput
    data: XOR<programmesUpdateWithoutUsersInput, programmesUncheckedUpdateWithoutUsersInput>
  }

  export type programmesUpdateManyWithWhereWithoutUsersInput = {
    where: programmesScalarWhereInput
    data: XOR<programmesUpdateManyMutationInput, programmesUncheckedUpdateManyWithoutUsersInput>
  }

  export type labsUpsertWithoutUsersInput = {
    update: XOR<labsUpdateWithoutUsersInput, labsUncheckedUpdateWithoutUsersInput>
    create: XOR<labsCreateWithoutUsersInput, labsUncheckedCreateWithoutUsersInput>
    where?: labsWhereInput
  }

  export type labsUpdateToOneWithWhereWithoutUsersInput = {
    where?: labsWhereInput
    data: XOR<labsUpdateWithoutUsersInput, labsUncheckedUpdateWithoutUsersInput>
  }

  export type labsUpdateWithoutUsersInput = {
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUpdateManyWithoutLabsNestedInput
    provinces?: provincesUpdateOneRequiredWithoutLabsNestedInput
    programmes?: programmesUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUpdateManyWithoutLabsNestedInput
  }

  export type labsUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    province_id?: IntFieldUpdateOperationsInput | number
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUncheckedUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutLabsNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUncheckedUpdateManyWithoutLabsNestedInput
  }

  export type attendance_auditsCreateManyAttendance_logsInput = {
    id?: number
    changed_by: number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string | null
  }

  export type attendance_auditsUpdateWithoutAttendance_logsInput = {
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    users?: usersUpdateOneRequiredWithoutAttendance_auditsNestedInput
  }

  export type attendance_auditsUncheckedUpdateWithoutAttendance_logsInput = {
    id?: IntFieldUpdateOperationsInput | number
    changed_by?: IntFieldUpdateOperationsInput | number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type attendance_auditsUncheckedUpdateManyWithoutAttendance_logsInput = {
    id?: IntFieldUpdateOperationsInput | number
    changed_by?: IntFieldUpdateOperationsInput | number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type assetsCreateManyLabsInput = {
    id?: number
    asset_name: string
    category: string
    serial_number: string
    status: string
    created_by: number
    fault_description?: string | null
  }

  export type attendance_logsCreateManyLabsInput = {
    id?: number
    user_id: number
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
  }

  export type enquiriesCreateManyLabsInput = {
    id?: number
    tracking_number: string
    student_name: string
    student_number: string
    category: string
    description: string
    status: string
    resolution_note?: string | null
    assigned_to?: number | null
    escalated: boolean
    created_at?: Date | string | null
    escalation_reason?: string | null
    not_resolved_reason?: string | null
    assigned_by?: number | null
    closed_by?: number | null
    escalated_at?: Date | string | null
    assigned_at?: Date | string | null
    in_progress_at?: Date | string | null
    resolved_at?: Date | string | null
    closed_at?: Date | string | null
  }

  export type programmesCreateManyLabsInput = {
    id?: number
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    created_by: number
    created_at?: Date | string | null
  }

  export type usersCreateManyLabsInput = {
    id?: number
    full_name: string
    staff_number?: string | null
    email: string
    password_hash: string
    role: string
    active: boolean
  }

  export type visitorsCreateManyLabsInput = {
    id?: number
    visitor_name: string
    category: string
    purpose: string
    visit_date: Date | string
    student_number?: string | null
    cellphone_number?: string | null
    sace_number?: string | null
    id_number_encrypted?: string | null
  }

  export type assetsUpdateWithoutLabsInput = {
    asset_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    serial_number?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    fault_description?: NullableStringFieldUpdateOperationsInput | string | null
    users?: usersUpdateOneRequiredWithoutAssetsNestedInput
  }

  export type assetsUncheckedUpdateWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    asset_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    serial_number?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    created_by?: IntFieldUpdateOperationsInput | number
    fault_description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type assetsUncheckedUpdateManyWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    asset_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    serial_number?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    created_by?: IntFieldUpdateOperationsInput | number
    fault_description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type attendance_logsUpdateWithoutLabsInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attendance_audits?: attendance_auditsUpdateManyWithoutAttendance_logsNestedInput
    users?: usersUpdateOneRequiredWithoutAttendance_logsNestedInput
  }

  export type attendance_logsUncheckedUpdateWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutAttendance_logsNestedInput
  }

  export type attendance_logsUncheckedUpdateManyWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    user_id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type enquiriesUpdateWithoutLabsInput = {
    tracking_number?: StringFieldUpdateOperationsInput | string
    student_name?: StringFieldUpdateOperationsInput | string
    student_number?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    resolution_note?: NullableStringFieldUpdateOperationsInput | string | null
    escalated?: BoolFieldUpdateOperationsInput | boolean
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalation_reason?: NullableStringFieldUpdateOperationsInput | string | null
    not_resolved_reason?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_by?: NullableIntFieldUpdateOperationsInput | number | null
    closed_by?: NullableIntFieldUpdateOperationsInput | number | null
    escalated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assigned_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    in_progress_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    users?: usersUpdateOneWithoutEnquiriesNestedInput
  }

  export type enquiriesUncheckedUpdateWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    tracking_number?: StringFieldUpdateOperationsInput | string
    student_name?: StringFieldUpdateOperationsInput | string
    student_number?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    resolution_note?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_to?: NullableIntFieldUpdateOperationsInput | number | null
    escalated?: BoolFieldUpdateOperationsInput | boolean
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalation_reason?: NullableStringFieldUpdateOperationsInput | string | null
    not_resolved_reason?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_by?: NullableIntFieldUpdateOperationsInput | number | null
    closed_by?: NullableIntFieldUpdateOperationsInput | number | null
    escalated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assigned_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    in_progress_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type enquiriesUncheckedUpdateManyWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    tracking_number?: StringFieldUpdateOperationsInput | string
    student_name?: StringFieldUpdateOperationsInput | string
    student_number?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    resolution_note?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_to?: NullableIntFieldUpdateOperationsInput | number | null
    escalated?: BoolFieldUpdateOperationsInput | boolean
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalation_reason?: NullableStringFieldUpdateOperationsInput | string | null
    not_resolved_reason?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_by?: NullableIntFieldUpdateOperationsInput | number | null
    closed_by?: NullableIntFieldUpdateOperationsInput | number | null
    escalated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assigned_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    in_progress_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type programmesUpdateWithoutLabsInput = {
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutProgrammesNestedInput
    users?: usersUpdateOneRequiredWithoutProgrammesNestedInput
  }

  export type programmesUncheckedUpdateWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: IntFieldUpdateOperationsInput | number
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutProgrammesNestedInput
  }

  export type programmesUncheckedUpdateManyWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    created_by?: IntFieldUpdateOperationsInput | number
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type usersUpdateWithoutLabsInput = {
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUpdateManyWithoutUsersNestedInput
    assets?: assetsUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutUsersNestedInput
    programmes?: programmesUpdateManyWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
    activity_logs?: activity_logsUncheckedUpdateManyWithoutUsersNestedInput
    announcements?: announcementsUncheckedUpdateManyWithoutUsersNestedInput
    assets?: assetsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutUsersNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutUsersNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutUsersNestedInput
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutUsersNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutUsersNestedInput
  }

  export type usersUncheckedUpdateManyWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    full_name?: StringFieldUpdateOperationsInput | string
    staff_number?: NullableStringFieldUpdateOperationsInput | string | null
    email?: StringFieldUpdateOperationsInput | string
    password_hash?: StringFieldUpdateOperationsInput | string
    role?: StringFieldUpdateOperationsInput | string
    active?: BoolFieldUpdateOperationsInput | boolean
  }

  export type visitorsUpdateWithoutLabsInput = {
    visitor_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    visit_date?: DateTimeFieldUpdateOperationsInput | Date | string
    student_number?: NullableStringFieldUpdateOperationsInput | string | null
    cellphone_number?: NullableStringFieldUpdateOperationsInput | string | null
    sace_number?: NullableStringFieldUpdateOperationsInput | string | null
    id_number_encrypted?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type visitorsUncheckedUpdateWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    visitor_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    visit_date?: DateTimeFieldUpdateOperationsInput | Date | string
    student_number?: NullableStringFieldUpdateOperationsInput | string | null
    cellphone_number?: NullableStringFieldUpdateOperationsInput | string | null
    sace_number?: NullableStringFieldUpdateOperationsInput | string | null
    id_number_encrypted?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type visitorsUncheckedUpdateManyWithoutLabsInput = {
    id?: IntFieldUpdateOperationsInput | number
    visitor_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    purpose?: StringFieldUpdateOperationsInput | string
    visit_date?: DateTimeFieldUpdateOperationsInput | Date | string
    student_number?: NullableStringFieldUpdateOperationsInput | string | null
    cellphone_number?: NullableStringFieldUpdateOperationsInput | string | null
    sace_number?: NullableStringFieldUpdateOperationsInput | string | null
    id_number_encrypted?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type programme_facilitatorsCreateManyProgrammesInput = {
    user_id: number
  }

  export type programme_facilitatorsUpdateWithoutProgrammesInput = {
    users?: usersUpdateOneRequiredWithoutProgramme_facilitatorsNestedInput
  }

  export type programme_facilitatorsUncheckedUpdateWithoutProgrammesInput = {
    user_id?: IntFieldUpdateOperationsInput | number
  }

  export type programme_facilitatorsUncheckedUpdateManyWithoutProgrammesInput = {
    user_id?: IntFieldUpdateOperationsInput | number
  }

  export type labsCreateManyProvincesInput = {
    id?: number
    name: string
    latitude: number
    longitude: number
    radius_meters: number
  }

  export type labsUpdateWithoutProvincesInput = {
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUpdateManyWithoutLabsNestedInput
    programmes?: programmesUpdateManyWithoutLabsNestedInput
    users?: usersUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUpdateManyWithoutLabsNestedInput
  }

  export type labsUncheckedUpdateWithoutProvincesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
    assets?: assetsUncheckedUpdateManyWithoutLabsNestedInput
    attendance_logs?: attendance_logsUncheckedUpdateManyWithoutLabsNestedInput
    enquiries?: enquiriesUncheckedUpdateManyWithoutLabsNestedInput
    programmes?: programmesUncheckedUpdateManyWithoutLabsNestedInput
    users?: usersUncheckedUpdateManyWithoutLabsNestedInput
    visitors?: visitorsUncheckedUpdateManyWithoutLabsNestedInput
  }

  export type labsUncheckedUpdateManyWithoutProvincesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    radius_meters?: FloatFieldUpdateOperationsInput | number
  }

  export type activity_logsCreateManyUsersInput = {
    id?: number
    actor_name: string
    actor_role: string
    action: string
    entity_type: string
    entity_id?: number | null
    entity_label?: string | null
    timestamp: Date | string
  }

  export type announcementsCreateManyUsersInput = {
    id?: number
    title: string
    message: string
    poster_filename?: string | null
    created_at?: Date | string | null
    expiry_date: Date | string
  }

  export type assetsCreateManyUsersInput = {
    id?: number
    asset_name: string
    category: string
    serial_number: string
    status: string
    lab_id: number
    fault_description?: string | null
  }

  export type attendance_auditsCreateManyUsersInput = {
    id?: number
    attendance_id: number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: Date | string | null
  }

  export type attendance_logsCreateManyUsersInput = {
    id?: number
    lab_id: number
    date: Date | string
    clock_in_time?: Date | string | null
    clock_out_time?: Date | string | null
    login_latitude?: number | null
    login_longitude?: number | null
    logout_latitude?: number | null
    logout_longitude?: number | null
    early_departure_reason?: string | null
    created_at?: Date | string | null
  }

  export type enquiriesCreateManyUsersInput = {
    id?: number
    tracking_number: string
    student_name: string
    student_number: string
    category: string
    description: string
    status: string
    resolution_note?: string | null
    lab_id: number
    escalated: boolean
    created_at?: Date | string | null
    escalation_reason?: string | null
    not_resolved_reason?: string | null
    assigned_by?: number | null
    closed_by?: number | null
    escalated_at?: Date | string | null
    assigned_at?: Date | string | null
    in_progress_at?: Date | string | null
    resolved_at?: Date | string | null
    closed_at?: Date | string | null
  }

  export type programme_facilitatorsCreateManyUsersInput = {
    programme_id: number
  }

  export type programmesCreateManyUsersInput = {
    id?: number
    title: string
    objective: string
    target_audience: string
    attendance_count: number
    activities_done: string
    date: Date | string
    start_time: Date | string
    end_time: Date | string
    lab_id: number
    created_at?: Date | string | null
  }

  export type activity_logsUpdateWithoutUsersInput = {
    actor_name?: StringFieldUpdateOperationsInput | string
    actor_role?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entity_type?: StringFieldUpdateOperationsInput | string
    entity_id?: NullableIntFieldUpdateOperationsInput | number | null
    entity_label?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type activity_logsUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    actor_name?: StringFieldUpdateOperationsInput | string
    actor_role?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entity_type?: StringFieldUpdateOperationsInput | string
    entity_id?: NullableIntFieldUpdateOperationsInput | number | null
    entity_label?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type activity_logsUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    actor_name?: StringFieldUpdateOperationsInput | string
    actor_role?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    entity_type?: StringFieldUpdateOperationsInput | string
    entity_id?: NullableIntFieldUpdateOperationsInput | number | null
    entity_label?: NullableStringFieldUpdateOperationsInput | string | null
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type announcementsUpdateWithoutUsersInput = {
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    poster_filename?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiry_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type announcementsUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    poster_filename?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiry_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type announcementsUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    poster_filename?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiry_date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type assetsUpdateWithoutUsersInput = {
    asset_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    serial_number?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    fault_description?: NullableStringFieldUpdateOperationsInput | string | null
    labs?: labsUpdateOneRequiredWithoutAssetsNestedInput
  }

  export type assetsUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    asset_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    serial_number?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    lab_id?: IntFieldUpdateOperationsInput | number
    fault_description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type assetsUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    asset_name?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    serial_number?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    lab_id?: IntFieldUpdateOperationsInput | number
    fault_description?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type attendance_auditsUpdateWithoutUsersInput = {
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attendance_logs?: attendance_logsUpdateOneRequiredWithoutAttendance_auditsNestedInput
  }

  export type attendance_auditsUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    attendance_id?: IntFieldUpdateOperationsInput | number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type attendance_auditsUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    attendance_id?: IntFieldUpdateOperationsInput | number
    old_values?: NullableJsonNullValueInput | InputJsonValue
    new_values?: NullableJsonNullValueInput | InputJsonValue
    timestamp?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type attendance_logsUpdateWithoutUsersInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attendance_audits?: attendance_auditsUpdateManyWithoutAttendance_logsNestedInput
    labs?: labsUpdateOneRequiredWithoutAttendance_logsNestedInput
  }

  export type attendance_logsUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    lab_id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    attendance_audits?: attendance_auditsUncheckedUpdateManyWithoutAttendance_logsNestedInput
  }

  export type attendance_logsUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    lab_id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    clock_in_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    clock_out_time?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    login_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    login_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_latitude?: NullableFloatFieldUpdateOperationsInput | number | null
    logout_longitude?: NullableFloatFieldUpdateOperationsInput | number | null
    early_departure_reason?: NullableStringFieldUpdateOperationsInput | string | null
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type enquiriesUpdateWithoutUsersInput = {
    tracking_number?: StringFieldUpdateOperationsInput | string
    student_name?: StringFieldUpdateOperationsInput | string
    student_number?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    resolution_note?: NullableStringFieldUpdateOperationsInput | string | null
    escalated?: BoolFieldUpdateOperationsInput | boolean
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalation_reason?: NullableStringFieldUpdateOperationsInput | string | null
    not_resolved_reason?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_by?: NullableIntFieldUpdateOperationsInput | number | null
    closed_by?: NullableIntFieldUpdateOperationsInput | number | null
    escalated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assigned_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    in_progress_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    labs?: labsUpdateOneRequiredWithoutEnquiriesNestedInput
  }

  export type enquiriesUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    tracking_number?: StringFieldUpdateOperationsInput | string
    student_name?: StringFieldUpdateOperationsInput | string
    student_number?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    resolution_note?: NullableStringFieldUpdateOperationsInput | string | null
    lab_id?: IntFieldUpdateOperationsInput | number
    escalated?: BoolFieldUpdateOperationsInput | boolean
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalation_reason?: NullableStringFieldUpdateOperationsInput | string | null
    not_resolved_reason?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_by?: NullableIntFieldUpdateOperationsInput | number | null
    closed_by?: NullableIntFieldUpdateOperationsInput | number | null
    escalated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assigned_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    in_progress_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type enquiriesUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    tracking_number?: StringFieldUpdateOperationsInput | string
    student_name?: StringFieldUpdateOperationsInput | string
    student_number?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    resolution_note?: NullableStringFieldUpdateOperationsInput | string | null
    lab_id?: IntFieldUpdateOperationsInput | number
    escalated?: BoolFieldUpdateOperationsInput | boolean
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    escalation_reason?: NullableStringFieldUpdateOperationsInput | string | null
    not_resolved_reason?: NullableStringFieldUpdateOperationsInput | string | null
    assigned_by?: NullableIntFieldUpdateOperationsInput | number | null
    closed_by?: NullableIntFieldUpdateOperationsInput | number | null
    escalated_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    assigned_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    in_progress_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    resolved_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    closed_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type programme_facilitatorsUpdateWithoutUsersInput = {
    programmes?: programmesUpdateOneRequiredWithoutProgramme_facilitatorsNestedInput
  }

  export type programme_facilitatorsUncheckedUpdateWithoutUsersInput = {
    programme_id?: IntFieldUpdateOperationsInput | number
  }

  export type programme_facilitatorsUncheckedUpdateManyWithoutUsersInput = {
    programme_id?: IntFieldUpdateOperationsInput | number
  }

  export type programmesUpdateWithoutUsersInput = {
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    programme_facilitators?: programme_facilitatorsUpdateManyWithoutProgrammesNestedInput
    labs?: labsUpdateOneRequiredWithoutProgrammesNestedInput
  }

  export type programmesUncheckedUpdateWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    lab_id?: IntFieldUpdateOperationsInput | number
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    programme_facilitators?: programme_facilitatorsUncheckedUpdateManyWithoutProgrammesNestedInput
  }

  export type programmesUncheckedUpdateManyWithoutUsersInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    objective?: StringFieldUpdateOperationsInput | string
    target_audience?: StringFieldUpdateOperationsInput | string
    attendance_count?: IntFieldUpdateOperationsInput | number
    activities_done?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    start_time?: DateTimeFieldUpdateOperationsInput | Date | string
    end_time?: DateTimeFieldUpdateOperationsInput | Date | string
    lab_id?: IntFieldUpdateOperationsInput | number
    created_at?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}