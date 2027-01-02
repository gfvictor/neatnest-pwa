const config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  rootDir: 'src',
  testRegex: '.*\\.spec\\.ts$',
  moduleNameMapper: {
    '^@neatnest/(.*)$': '<rootDir>/$1',
  },
}

export default config
