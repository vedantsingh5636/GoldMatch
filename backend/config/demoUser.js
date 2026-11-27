export const DEFAULT_DEMO_USER_ID = '674000000000000000000001';

export const getDemoUserId = (req) => {
  return req?.headers?.['x-demo-user-id'] || process.env.DEMO_USER_ID || DEFAULT_DEMO_USER_ID;
};
