FROM debian:12

RUN apt update && apt install -y nodejs npm wget

RUN wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.3/install.sh | bash
# Definir variable de entorno para nvm
ENV NVM_DIR=/root/.nvm

# Instalar Node con nvm y dejarlo como default
RUN . "$NVM_DIR/nvm.sh" \
    && nvm install v20.19.5

# RUN npm create vite@latest app -- --template react
WORKDIR /app

# Lanzar el proyecto usando la version correspondiente descargada en el nvm.sh
CMD [ "bash", "-c", ". $NVM_DIR/nvm.sh && npm run dev" ]