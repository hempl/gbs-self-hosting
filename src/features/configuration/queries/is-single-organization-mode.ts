// If environment variable GBS_SINGLE_ORG is set to "false" you are in multiple organizations mode.
// If GBS_SINGLE_ORG is not set or set to "true" you are in single organization mode.

export const isSingleOrganizationMode = () => {
  const singleOrgFlag = process.env.GBS_SINGLE_ORG
  return singleOrgFlag == "false" ? false : true
}
