"use strict";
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
exports.AgentForm = void 0;
var client_1 = require("@/trpc/client");
var react_query_1 = require("@tanstack/react-query");
var react_hook_form_1 = require("react-hook-form");
var schema_1 = require("../../schema");
var zod_1 = require("@hookform/resolvers/zod");
var form_1 = require("@/components/ui/form");
var generated_avatar_1 = require("@/components/generated-avatar");
var input_1 = require("@/components/ui/input");
var textarea_1 = require("@/components/ui/textarea");
var button_1 = require("@/components/ui/button");
var sonner_1 = require("sonner");
exports.AgentForm = function (_a) {
    var _b, _c;
    var onSuccess = _a.onSuccess, onCancel = _a.onCancel, initialvalues = _a.initialvalues;
    var trpc = client_1.useTRPC();
    var queryClient = react_query_1.useQueryClient();
    var createAgent = react_query_1.useMutation(trpc.agents.create.mutationOptions({
        onSuccess: function () { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, queryClient.invalidateQueries(trpc.agents.getMany.queryOptions({}))];
                    case 1:
                        _a.sent();
                        if (!initialvalues) return [3 /*break*/, 3];
                        return [4 /*yield*/, queryClient.invalidateQueries(trpc.agents.getOne.queryOptions({ id: initialvalues.id }))];
                    case 2:
                        _a.sent();
                        _a.label = 3;
                    case 3:
                        ;
                        onSuccess === null || onSuccess === void 0 ? void 0 : onSuccess();
                        return [2 /*return*/];
                }
            });
        }); },
        onError: function (error) {
            sonner_1.toast.error(error.message);
        }
    }));
    var form = react_hook_form_1.useForm({
        resolver: zod_1.zodResolver(schema_1.agentsInsertSchema),
        defaultValues: {
            name: (_b = initialvalues === null || initialvalues === void 0 ? void 0 : initialvalues.name) !== null && _b !== void 0 ? _b : "",
            instruction: (_c = initialvalues === null || initialvalues === void 0 ? void 0 : initialvalues.instruction) !== null && _c !== void 0 ? _c : ""
        }
    });
    var isEdit = initialvalues === null || initialvalues === void 0 ? void 0 : initialvalues.id;
    var isPending = createAgent.isPending;
    var onSubmit = function (values) {
        if (isEdit) {
        }
        else {
            createAgent.mutate(values);
        }
    };
    return (React.createElement(form_1.Form, __assign({}, form),
        React.createElement("form", { className: "space-y-4", onSubmit: form.handleSubmit(onSubmit) },
            React.createElement(generated_avatar_1.GeneratedAvatar, { seed: form.watch("name"), variant: "botttsNeutral", className: "border size-16" }),
            React.createElement(form_1.FormField, { name: "name", control: form.control, render: function (_a) {
                    var field = _a.field;
                    return (React.createElement(form_1.FormItem, null,
                        React.createElement(form_1.FormLabel, null, "Name"),
                        React.createElement(form_1.FormControl, null,
                            React.createElement(input_1.Input, __assign({}, field, { placeholder: "name" }))),
                        React.createElement(form_1.FormMessage, null)));
                } }),
            React.createElement(form_1.FormField, { name: "name", control: form.control, render: function (_a) {
                    var field = _a.field;
                    return (React.createElement(form_1.FormItem, null,
                        React.createElement(form_1.FormLabel, null, "Instructions"),
                        React.createElement(form_1.FormControl, null,
                            React.createElement(textarea_1.Textarea, __assign({}, field, { placeholder: "you are helpful math assistant that ...." }))),
                        React.createElement(form_1.FormMessage, null)));
                } }),
            React.createElement("div", { className: "flex items-center gap-x-2" },
                onCancel && (React.createElement(button_1.Button, { disabled: isPending, type: "button", variant: "ghost" }, "Cancel")),
                React.createElement(button_1.Button, { type: "submit", disabled: isPending }, "Submit")))));
};
