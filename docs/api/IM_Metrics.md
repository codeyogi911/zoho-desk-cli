# IM_Metrics

Source: [`v1.0/IM_Metrics.json`](https://github.com/zoho/zohodesk-oas/blob/master/v1.0/IM_Metrics.json) @ `master`

### GET `/api/v1/im/metrics/agents`

**Get Agents Metrics**

This data provides leads/managers with a holistic details into agents performance and can be used in coaching them.

**Parameters**

| name | in | required | notes |
|---|---|---|---|
| `duration` | query | **yes** | Duration to filter the metrics. Available values are @LAST24HOURS@, @TODAY@, @YESTERDAY@, @LAST_7_DAYS@, @LAST_30_DAYS@, @THIS_WEEK@, @LAST_ |
| `agentIds` | query | no | To filter Agent Metrics only for particular Agents. It's a Optional Param |
| `attributeGroup` | query | **yes** | Denotes which attribute group data is required. Eg: RESPONSIVENESS - AVG_RESPONSE_TIME comes under responsiveness group. It's Mandatory Para |
| `departmentId` | query | **yes** | Filter agent metrics in given department Id |
| `attributes` | query | **yes** | Denotes which metrics are required in the response. Its a mandatory Param. Eg: AVG_RESPONSE_TIME of agent.This is a list-based parameter you |
| `integrationService` | query | no | Agent metrics for a particular integration service. Available values are @TELEGRAM@, @TWILIO@, @LINE@, @WECHAT@, @WHATSAPP@, @FACEBOOKMESSEN |
| `channelIds` | query | no | To filter Agent Metrics only on a list of channelIds. It's a Optional Param |
| _(1 cross-file ref not inlined)_ | | | |

