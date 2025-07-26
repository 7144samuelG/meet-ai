"use strict";
var __makeTemplateObject = (this && this.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.agentsRouter = void 0;
var schema_1 = require("@/db/schema");
var db_1 = require("../../../db");
var init_1 = require("../../../trpc/init");
var schema_2 = require("../schema");
var drizzle_orm_1 = require("drizzle-orm");
var zod_1 = require("zod");
var constants_1 = require("@/constants");
exports.agentsRouter = init_1.createTRPCRouter({
    getOne: init_1.protectedProcedures.input(zod_1.z.object({ id: zod_1.z.string() })).query(function (_a) {
        var input = _a.input;
        return __awaiter(void 0, void 0, void 0, function () {
            var existingAgent;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, db_1.db.select(__assign(__assign({}, drizzle_orm_1.getTableColumns(schema_1.agents)), { MeetingCount: drizzle_orm_1.sql(templateObject_1 || (templateObject_1 = __makeTemplateObject(["5"], ["5"]))) })).from(schema_1.agents).where(drizzle_orm_1.eq(schema_1.agents.id, input.id))];
                    case 1:
                        existingAgent = (_b.sent())[0];
                        return [2 /*return*/, existingAgent];
                }
            });
        });
    }),
    getMany: init_1.protectedProcedures.input(zod_1.z.object({
        page: zod_1.z.number()["default"](constants_1.DEFAULT_PAGE),
        pageSize: zod_1.z.number().min(constants_1.MIN_PAGE_SIZE).max(constants_1.MAX_PAGE_SIZE)["default"](constants_1.DEFAULT_PAGE_SIZE),
        search: zod_1.z.string().nullish()
    })).query(function (_a) {
        var ctx = _a.ctx, input = _a.input;
        return __awaiter(void 0, void 0, void 0, function () {
            var _b, data;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        _b = void 0;
                        return [4 /*yield*/, db_1.db.select(__assign(__assign({}, drizzle_orm_1.getTableColumns(schema_1.agents)), { MeetingCount: drizzle_orm_1.sql(templateObject_2 || (templateObject_2 = __makeTemplateObject(["5"], ["5"]))) })).from(schema_1.agents)
                                .where(drizzle_orm_1.and(drizzle_orm_1.eq(schema_1.agents.userid, ctx.auth.user.id), (input === null || input === void 0 ? void 0 : input.search) ? drizzle_orm_1.ilike(schema_1.agents.name, "%" + input.search + "%") : undefined))];
                    case 1:
                        data = _c.sent();
                        return [2 /*return*/, data];
                }
            });
        });
    }),
    create: init_1.protectedProcedures.input(schema_2.agentsInsertSchema).mutation(function (_a) {
        var ctx = _a.ctx, input = _a.input;
        return __awaiter(void 0, void 0, void 0, function () {
            var createdAgent;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0: return [4 /*yield*/, db_1.db.insert(schema_1.agents).values(__assign(__assign({}, input), { userid: ctx.auth.user.id })).returning()];
                    case 1:
                        createdAgent = (_b.sent())[0];
                        return [2 /*return*/, createdAgent];
                }
            });
        });
    })
});
var templateObject_1, templateObject_2;
