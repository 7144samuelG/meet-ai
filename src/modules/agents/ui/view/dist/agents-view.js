"use client";
"use strict";
exports.__esModule = true;
exports.ErrorView = exports.ViewLoading = exports.AgentsView = void 0;
var column_1 = require("@/components/column");
var data_table_1 = require("@/components/data-table");
var empty_state_1 = require("@/components/empty-state");
var error_state_1 = require("@/components/error-state");
var loading_state_1 = require("@/components/loading-state");
var client_1 = require("@/trpc/client");
var react_query_1 = require("@tanstack/react-query");
exports.AgentsView = function () {
    var trpc = client_1.useTRPC();
    var data = react_query_1.useSuspenseQuery(trpc.agents.getMany.queryOptions({})).data;
    return (React.createElement("div", { className: "flex-1 pb-4 px-4 md:px-8 flex flex-col gap-y-4" },
        React.createElement(data_table_1.DataTable, { data: data, columns: column_1.columns }),
        data.length === 0 && (React.createElement(empty_state_1.EmptyState, { title: "create your first agent", description: "create an agent to join your meeting.Each agent.Each agent will follow your instructions and can interact with participants during call" }))));
};
exports.ViewLoading = function () {
    return (React.createElement(loading_state_1.LoadingState, { title: "loading", description: "This may takes a few seconds" }));
};
exports.ErrorView = function () {
    return (React.createElement(error_state_1.ErrorState, { title: "Error loading agents", description: "Please try again later " }));
};
