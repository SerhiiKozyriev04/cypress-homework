FROM cypress/included:12.8.1

WORKDIR /e2e

COPY cypress ./cypress
COPY cypress.docker.config.js ./

ENTRYPOINT ["cypress", "run"]

CMD ["--browser", "firefox", "--headless", "--config-file", "cypress.docker.config.js"]
