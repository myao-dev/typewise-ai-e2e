function readTypewiseEnv() {
  const typewiseAuthUrl = process.env.TYPEWISE_AUTH_URL;

  if (!typewiseAuthUrl) {
    throw new Error('Missing required environment variable: TYPEWISE_AUTH_URL');
  }

  return {
    typewiseAuthUrl
  };
}

module.exports = {
  getEnv: readTypewiseEnv
};
