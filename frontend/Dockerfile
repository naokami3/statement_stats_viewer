FROM node:22-slim

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# ポート指定を残します
EXPOSE 3000

# デフォルトの起動コマンド
CMD ["npm", "run", "dev"]
