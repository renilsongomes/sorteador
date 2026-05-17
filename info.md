O grount é uma ferramenta para a automação de tarefas, o-com ele podemos  compilar o sass, o less, fazer compressão de imagens e arquivos
site:
gruntjs.com
primeiro abrimos o terminal de na pasta de nosso projeto;
faremos duas instalações do grount, uma de forma global:
npm i -g grunt-cli
//cli significa: comade line interface que é uma forma de disponibiizarmos o grunt pot meio de linha de comando;
depois disso faremos a instaaçaõ do grunt em nosso projeto:
primeiro para isso faremos a criação do np em nossa pasta, e para isso digitamos:
npm init
depois disso para instalar o grunt em nosso projeto digitamos:
npm i --save-dev grunt
quando finalizarmos a instalação vamos faze a edição package.json e inserir as seguintes informações:
nos scripts digitamos:
"grunt":"grunt",
depois precisamos criar também um arquivo de configuração do grunt, para isso digitamos:
gruntfile.js
para fazer a configuração inicial dessa ferramenta, dentro do file do grunt, digitamos as seguintes linhas:
Modules.exports = 
está linha que digitamos irá receber uma função, que por sua vez recebe um argumento que é o proprio grunt
e dentro das chaves digitamos grunt.()initConfig
isto é uma função, e colocamos ali dentro as chaves e iremos colocar ali dentro o atributo pkg: grunt.file.readJason("package.json")
ira ficar dessa maneira: 
module.exports = function(grunt){
    grunt.initConfig({
        pkg: grunt.file.readJSON('packge.json'),
    })
}
depois abriremos o terminal e digitaremos o seguinte:
npm run grunt
quanto digitarmos este comando, terá um aviso dizendo que essa tarefa chamada de defaunt não foi encontrada, no entanto o grunt foi execultado com sucesso;
CRIAÇÃO DE TAREFAS COM O GRUNT 
isso aqui é uma função e o primeiro argumento dessa função , colocaremos o nome da tarefa; o nome dessa tarefa será "olagrunt" e logo em seguida colocaremos uma virgula para inserir um segundo argumento, foi uma função, fzemos o mesmo com as chaves para abrir o bloco da função e dentro dele colocaremos um console.log()
e no terminal digitaremos o seguinte comando:
NPM RUN GRUNT
quanto testarmos este comando nessa situação ele não dará certo, pois ele irá procurar pela tarefa default, para que dê certo temos  que escrever este comando anterior e o nome da tarefa que foi criada "olagrunt"
ou seja assim:
 npm run grunt olagrunt
 e desse modo irá funcionar agora;
 Agora vamos pensar se tivessemos uma tarefa que é demorada, a compilação de varios arquivos sass ou less, a minifucação de imagens, isso seria mais demorado, para resolver isso precisamos tornar essas palavras ascicronas;;
 setTimeout(function() {})
serve para simular essecomportamento de uma tarefa demorada, e depois disso criamos a função como primeiro argumento , e depois da virgula colocamos o tempo em milissegundos, o tempo que será aguardado para se execultado, pos isso colocamos 3000 que é a mesma coisa de três segundos  e dentro dessa nova função iremos colocar o nosso input:
agora a nossa tarefa fica assim:
grunt.registerTask('olagrunt', function(){
    setTimeout(function() {
    console.log("olá grunt");
    }, 3000);

})

 e no terminal digitaremos:
 
 npm run grunt olagrunt
  se percebermos tudo foi execultado muito rapido, no entanto o nosso console.log não aparece na tarefa, e isso ocorreu pois o grunt não aguardou  esse setTimeout e para informar ao grunt que essa tarefa é demorada e que ele deve aguardar:
  para isso editamos a tarefa e colocamos o done;
     const done = this.async();
      e dentro depois do console.log chamaremos o done pois ele é uma funçao
      agora se formos ao terminal e digitarmos a mesma linha de comando que é:
      npm run grunt olagrunt
      dessa vez a mensagem irá aparecer;
      iremos agora criar   a tarefa defaunt, que será executada, quando digitarmos:
      npm run grunt
      parar isso que criamos o grunt.register.task, no entanto ao invés de fazer como fizemos anteriormente, não colocaremos uma função, mas sim um arrey com todas as tarefas que serão execultadas quando escrevermos npm run grunt
      Agora faremos a instalação do plugin do less, esse plugin foi desenvolvido para trabalhar com less dentro do grunt, no terminal digite:
      npm install --save-dev grunt-contrib-less
      Então esse é um plugin que alguem fez uma contibuição trazendo o less para ser entregado dentro do grunt,
      antes de escrever a tarefa defaunt, escrevemos:
      grunt.loadnpm  ('grunt-contrib-less')
      depois do carregamento que fizemos do package.json, iremos quebrar uma linha e escrever less:{
        development:{
            files:{
                main.css
            }
        }
      } 
      dentro de files colocamos o arquivo final(destino) que que queremos, depois colocamo após os dois pontos o arquivo de origem ;
      agora colocaremos o less dentro de tarefas defaunt para que a nossa tarefa já seja executada
      devemos também criar um arquivo main.less 
      e depois execultamos no terminal:
      npm run grunt 

      projeto de matematica
      src é a abreviação para source, ou seja é todo codigo que teremos, é também a pasta onde o programador vai trabalhar, todo que iremos esccrever estará ali, em scripts, teremos os codigos javascripts e styles teremos o nosso codigo de estilo
      para configurar o grunt para ele entender essa nossa pasta src  e os arquivos contidos
      Uma observação interessante é que o grunt que na parte de configuração do less, podemos reparar que  o less ele divide a compilação em desenvolvimento  e em produção.
      Então vamos configurar no grunt uma maneira que o trecho referente a production seja execultado apenas na vercel, que é o ambiente de internet que é disponivel para uanquer pessoa qie tenha um link;
      A parte de desenvolvimento que é a nossa maquina , que também é chamado de ambiente local, então onde registtramos a task default, iremos  criar uma nova task chamada build;
      build é um termo que utilizamos para publicar a nossa aplicação  ali no ambiente produtivo que é o caso da vercel, e utilizamos esta palavra como se fosse um verbo, por exemplo "bildar" ou "minha aplicação não bildou"
      configuramos os tasks os deixando assim:
      grunt.registerTask('default', ['less:development']);//trocamos o conteúdo que estava aqui e colocamos o seu novo endereço;
grunt.registerTask('build', ['less:production']);//isto é para acessar o nivel 
 E agora vamos fazer uma configuração no package.json;
no package.json temos o script: grunt:grunt que  quando execultar:
npm run grunt 
é essa seção que será executada:
grunt.registerTask('default', ['less:development']);

Temos também o script de build:grunt build que quan
que quando executarmos o:
npm run build
ira executar essa seção:
grunt.registerTask('build', ['less:production']);
uma curiosidade é que o npm run grunt, faz a compilação 
Para criar esse comportamento do grunt acompanhar as atualizações do  do nosso arquivo fonte vamos precisar instalar um plugin pelo terminal:
npm install --save-dev grunt-contrib-watch
depois da instalação, vamos até o gruntfile e faremos o carregamento desse novo pacote,digite no gruntfile:
grunt.npmTasks('grunt-contrib-watch')
depois disso no init config faremos a sua configuração:
Para execultar a tarefa, execultamos:
npm run grunt
aula de compressão 
o elemento main ele será o container  da nossa aplicação 
    algo que não está legal é esse link logo abaixo do html que está apontando apenas para o css do 
    ambiente dev, ó que se fossemos subir uma vercel dessa maneira não iria ficar legal, 
    o correto é termos um html que aponte dapa dev e um que aponte para dist,
    conseguimos fazer isso através de um plugin do grunt, então para resolvermos isso instalaremos o seguinte plugin:
    npm install --save-dev grunt-replace

    depois faremos o corregamento do plugin no gruntFile
    gruntNpmTasks('grunt-replace')
    depois faremos a configuração do plugin:
    grunt init:
    replace
    colocamos as informações necessarias lá mesmo,
    em seguida vamos configurAr a nosso html com o endereço que criamos nom watch:"ENDERECO_DO_CSS",precisamos colocar ele no lugar onde está o nosso entereço do nosso css atualmente
    depois iremos textar:
    npm run grunt replace:dev
    deve refere-se ao ambiente 
    depois que execultamos o arquivo index.html foi corrigido e o endereço do css estava certo, muito bem corrigido;
    agora faremos a configuração para o ambiente de produção e ao mesmo tempo fazendo com que o arquivo seja minificado;
    para isso precisamos instalar outro plugin que é o grunt-contrib-htmlmin:
    npm install --save-dev grunt-contrib-htmlmin
depois faremos o carregamento do plugin:
grunt.loadNpmTasks{'grunt-contrib-htmlmin'};
no nosso ambiente de produção criaremos uma pasta temporaria, pegaremos ela em source(src) irá minificar e colocar ela na pasta temporaria e quando formos fazer o replace(substituir) do endereço do css, iremos pegar esse arquivo que está na pasta temporaria, substituir os valores e mandar este arquivo para a pasta dist, o nome dela é "prebild"
Algo importante de se faer quando tem uma pasta temporaria é apagar esta pasta, isso depois da execução do build, iremos fazer isso através de um plugin do grunt:
npm install --save-dev grunt-contrib-clean
assim como todos so outros que baixamos ele tem que ser configurar=do no grunt no grunt init,
ser acrecentado no 
grunt.loadNpmTasks
e ser registrado no 
grunt.registerTask

coomo gerar um numero aleatorio no java script?
para gerar um numero aleatorio utilizamos o Math.random()
ele naturalmente gera um numero entre 0 e u, para que possamos conseguir gerar um número até o número que o usuario digitou, devemos pegar o retorno da função e multiplicar  pelo valor insegrido pelo usuario, devemos fazer isso pelo seguinte:
Imagina que tenhamos tido como resultado o número 1 se multiplicarmos ele pelo 45, teremos o 45, 
uma outra observação é que ele não consegue trabalhar corretamente com numeros aleatorios, mas temos um metodo que iremos citar mais na frente que ensina como arredondar os numeros no java script, 
então crie um arquivo javascript e dentro dele digite o comando que está presente lá,
depois iremos, agora vamos ter que fazer com que o html import esse arquivo