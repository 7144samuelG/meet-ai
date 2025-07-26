"use strict";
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
var auth_1 = require("@/lib/auth");
var list_header_1 = require("@/modules/agents/ui/componets/list-header");
var agents_view_1 = require("@/modules/agents/ui/view/agents-view");
var server_1 = require("@/trpc/server");
var react_query_1 = require("@tanstack/react-query");
var headers_1 = require("next/headers");
var navigation_1 = require("next/navigation");
var react_1 = require("react");
var react_error_boundary_1 = require("react-error-boundary");
var Agents = function () { return __awaiter(void 0, void 0, void 0, function () {
    var session, _a, _b, _c, queryClient;
    return __generator(this, function (_d) {
        switch (_d.label) {
            case 0:
                _b = (_a = auth_1.auth.api).getSession;
                _c = {};
                return [4 /*yield*/, headers_1.headers()];
            case 1: return [4 /*yield*/, _b.apply(_a, [(_c.headers = _d.sent(),
                        _c)])];
            case 2:
                session = _d.sent();
                if (!session) {
                    navigation_1.redirect("/sign-in");
                }
                queryClient = server_1.getQueryClient();
                void queryClient.prefetchQuery(server_1.trpc.agents.getMany.queryOptions({}));
                return [2 /*return*/, (React.createElement(React.Fragment, null,
                        React.createElement(list_header_1.AgentsListHeader, null),
                        React.createElement(react_query_1.HydrationBoundary, { state: react_query_1.dehydrate(queryClient) },
                            React.createElement(react_1.Suspense, { fallback: React.createElement(agents_view_1.ViewLoading, null) },
                                React.createElement(react_error_boundary_1.ErrorBoundary, { fallback: React.createElement(agents_view_1.ErrorView, null) },
                                    React.createElement(agents_view_1.AgentsView, null))))))];
        }
    });
}); };
exports["default"] = Agents;
