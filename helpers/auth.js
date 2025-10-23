// export const LINKEDIN_STATE = process.env.LINKEDIN_STATE;
// const LINKEDIN_SCOPE = process.env.LINKEDIN_SCOPE;
// const LINKEDIN_REDIRECT = process.env.LINKEDIN_REDIRECT;
// const LINKEDIN_CLIENT_ID = process.env.LINKEDIN_CLIENT_ID;
// const LINKEDIN_REDIRECT_CONNECT = process.env.LINKEDIN_REDIRECT_CONNECT;

export const getURLWithQueryParams = (base, params) => {
  const query = Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join("&");

  return `${base}?${query}`;
};

export const LINKEDIN_URL = getURLWithQueryParams(
  "https://www.linkedin.com/oauth/v2/authorization",
  {
    response_type: "code",
    client_id: "86zztkh4fz7m1s",
    redirect_uri: "https://beta.spp.community/api/oauth",
    state: "DCEeFWf45A53sddsKasdasdasdasedf4w34a45TyhgTR5",
    scope: "profile email openid",
  }
);

export const queryToObject = (queryString) => {
  const pairsString =
    queryString[0] === "?" ? queryString.slice(1) : queryString;
  const pairs = pairsString
    .split("&")
    .map((str) => str.split("=").map(decodeURIComponent));
  return pairs.reduce(
    (acc, [key, value]) => (key ? { ...acc, [key]: value } : acc),
    {}
  );
};
