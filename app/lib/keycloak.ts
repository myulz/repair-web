import Keycloak from "keycloak-js";

export function createKeycloakInstance(): Keycloak {
  return new Keycloak({
    url: "http://localhost:8080",
    realm: "loyalty",
    clientId: "repair-web",
  });
}
