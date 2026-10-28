/** Approved live-org binding. The runtime selects its authorized environment explicitly. */
export const SALESFORCE_STAGING = {
  connector: "salesforce/ahuja-website-staging",
  connectorId: "scl_zCUWsxh3bx1C3teaPD0QA",
  instance: "https://app-connect-2215.my.salesforce.com",
  apiVersion: "v68.0",
  orgId: "00Df6000009BydCEAS",
  userId: "005OW00000CzPYrYAN",
  username: "sohan.sharma@ahujaresidency.com",
  recordTypes: { apartment: "012OW000002LIGvYAO", hotel: "012OW000002LIIXYA4" },
} as const;

export const SALESFORCE_MAPPING_FIELDS = [
  "RecordTypeId", "LastName", "Company", "Email", "Phone", "Description", "LeadSource", "Status",
  "Check_in_Date__c", "Check_out_Date__c", "Booking_Date__c", "Duration__c", "Type__c",
  "What_is_Your_Query_About__c", "Banquets_Location__c", "Event_Date__c", "Event_Type__c",
  "Event_Type_Banquet__c", "Type_of_Event__c", "Hotel__c", "Hotels__c", "Location__c",
  "No_of_Adult__c", "No_of_Child__c", "Number_of_Attendees__c", "Queries__c",
  "utm_sources__c", "utm_mediums__c", "utm_campaigns__c", "utm_terms__c", "utm_contents__c",
] as const;
