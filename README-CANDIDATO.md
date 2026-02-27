### dependências devem ser instaladas

# Backend (Django): No diretório raiz, execute:
pip install django djangorestframework django-cors-headers

# Frontend (React/Vite): No diretório frontend, execute:
npm install
npm install @tailwindcss/postcss postcss autoprefixer axios

### Como rodar o projeto

Terminal 1 (Backend): python manage.py runserver
Terminal 2 (Frontend): npm run dev

# Qual foi a maior dificuldade que você encontrou e como superou?
Conseguir aplicar o django pelas documentaçoes sem nunca ter estudado sobre como funciona, você olhar para um models e pensar tem a mesma logica do array. Entender sobre mvp, ForeignKey e etc, foi a maior dificuldade que eu conseguir superar.

# O que você não teve tempo de fazer e como você faria se tivesse mais tempo?
Teria assistido esse video https://www.youtube.com/watch?v=YMRFCeaaYwA ele tem 5horas achei interessante que ele tambem criou uma loja, igual o projeto curioso se isso é um padrão, mas não para copiar, mas para aprender e entender.

Teria entendido mais sobre Tailwind CSS, eu entregaria com perfeição, quando eu abri um video rapido e me deparei com a aplicação diretamente no HTML achei curioso, estudei o Angular e já brinquei com o react, então uma surpresa e uma dificuldade que não superei.

# Link para Deploy (Bônus)
O projeto foi configurado para execução local. Para rodar via Docker, seria necessário criar um arquivo docker-compose.yml orquestrando dois containers: um para o Django (servido via Gunicorn) e outro para o React (estático via Nginx), compartilhando uma rede interna para comunicação da API.

# Seção final: Recomendações
Esse foi o teste mais curto que eu já tive, ja fiz uns teste de uma 4 dias, uma semana e o interessante é você devorar aquele linguagem entender sobre tudo o desafio é muito empolgante, inclusive tenho alguns em meu repositorio.

*Yago Nascimento Rabello*