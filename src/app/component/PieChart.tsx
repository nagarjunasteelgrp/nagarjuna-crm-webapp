import { AgChartsReact } from "ag-charts-react";
import React from "react";

const PieChart = ({ leadsCountByCourseId }: { leadsCountByCourseId?: any }) => {
  const data = {
    batchId: 46,
    category: "Validity",
    Follow_up_Leads: parseInt(
      leadsCountByCourseId?.[0]?.count ? leadsCountByCourseId?.[0]?.count : 4
    ),
    Opportunity_leads: parseInt(
      leadsCountByCourseId?.[1]?.count ? leadsCountByCourseId?.[1]?.count : 36
    ),
  };

  const updatedData = { ...data };

  const total = updatedData.Follow_up_Leads + updatedData.Opportunity_leads;
  const FollowupLeads =
    total > 0 ? (updatedData.Follow_up_Leads / total) * 100 : 0;
  const OpportunityLeads =
    total > 0 ? (updatedData.Opportunity_leads / total) * 100 : 0;

  const getFills = () => {
    if (FollowupLeads == 0 || OpportunityLeads == 0) {
      return ["#c0defb", "#c0defb"];
    } else {
      return ["#c0defb", "#9747ff"];
    }
  };

  const options: any = {
    width: 300,
    height: 308,

    // title: {
    //     text: "Analytics",
    // },

    series: [
      {
        type: "pie",
        angleKey: "value",
        labelKey: "category",

        innerLabels: [
          {
            text: `${total}`,
            fontWeight: "bold",
            fontSize: 20,
          },
          {
            text: `Total Salesperson`,
            margin: 7,
            fontSize: 14,
            fontWeight: 400,
          },
        ],
        innerRadiusOffset: -50,
        fills: getFills(),
      },
    ],
    data: [
      { category: "Follow up Leads", value: FollowupLeads, color: "#c0defb" },
      {
        category: "Opportunity Leads",
        value: OpportunityLeads,
        color: "#9747ff",
      },
    ],
  };

  return (
    <div>
      <AgChartsReact options={options} />
    </div>
  );
};

export default PieChart;
