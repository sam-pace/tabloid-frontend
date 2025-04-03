#!/bin/bash

if [ "$1" != "stg" ] && [ "$1" != "prod" ]; then
  echo "Argumento inválido. Use 'stg' ou 'prod'."
  exit 1
fi

cd infra || exit 1

terraform init

terraform workspace select $1

terraform apply -auto-approve
