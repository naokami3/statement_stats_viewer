FROM ruby:3.2.2-slim

# 必要なパッケージ（ビルドツール、DB接続ライブラリ、Git）
RUN apt-get update -qq && apt-get install -y build-essential libpq-dev git

WORKDIR /rails

# Gemfileをコピーしてインストール
COPY Gemfile Gemfile.lock ./
RUN bundle install

# ソースコード全体をコピー
COPY . .

EXPOSE 3000
CMD ["rails", "server", "-b", "0.0.0.0"]
