module.exports = function(grunt){
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),
        less:{
            development:{
                files:{
                    'dev/styles/main.css':'src/styles/main.less'
                }
            },
            production:{
                options:{
                    compress:true,
                },
                files:{
                    'dist/styles/main.min.css':'src/styles/main.less'
                }
            }
        },
        watch:{//faremos com que o index.html tambem sej visto pelo watch para que o replace sempre aconteça.

            less:{
                files:['src/styles/**/*.less'],//quanoo é apenas um * é para acessar qualquer arquivo dentro de qualquer pasta
                //utilizamos o ** duas vezes para ele acessar qualqer pasque adicionarmos aqui
                // no file irão os arquivos que serão acompanhados pelo grunt
                tasks:['less:development']//tarefas que serão executadas quando houver alguma modificação na regra que criamos acima no file;

            },//less é o nome da tarefa
        html:{
            files:['src/index.html'],
            tasks:['replace:dev']
        }
        },
        replace:{
            dev:{
                options:{
                    patterns:[
                        {//palavras que o plugin deve encontrar
                            match:'ENDEREÇO_DO_CSS',
                            replacement:'./styles/main.css'
                        },
                        {//palavras que o plugin deve encontrar
                            match:'ENDEREÇO_DO_js',
                            replacement:'../src/scripts/main.js'
                            //e somente nesse caso de desenvolvimento ele vai apontar para ../src/scripts/main.js,
                            //no ambiente de produção, na pasta  dist, faremos com que esse main.js saia do src, seja minificado e seja enviado para a pasta dist
                        }
                    ]//neste array colocaremso algumas palavras que queremos que o plugin faça o replace, ou seja a substituição;
                    //pois então ele vai encontrar a palavra e trocar pela palavra que definirmos
                },
                files:[
                    {
                        expand:true,
                        flatten:true,
                        src:['src/index.html'],//onde queremos que seja feita a substituição
                    dest:'dev/'//destino  do arquivo que já foi modificado;
                    }
                ]
            },
            dist:{
                options:{
                    patterns:[
                        {//palavras que o plugin deve encontrar
                            match:'ENDEREÇO_DO_CSS',
                            replacement:'./styles/main.min.css'
                        },
                        {//palavras que o plugin deve encontrar
                            match:'ENDEREÇO_DO_js',
                            replacement:'./src/scripts/main.min.js'
                            //e somente nesse caso de desenvolvimento ele vai apontar para ../src/scripts/main.js,
                            //no ambiente de produção, na pasta  dist, faremos com que esse main.js saia do src, seja minificado e seja enviado para a pasta dist
                        }
                    ]//neste array colocaremso algumas palavras que queremos que o plugin faça o replace, ou seja a substituição;
                    //pois então ele vai encontrar a palavra e trocar pela palavra que definirmos
                },
                files:[
                    {
                        expand:true,
                        flatten:true,
                        src:['prebuild/index.html'],//onde queremos que seja feita a substituição
                    dest:'dist/'//destino  do arquivo que já foi modificado;
                    }
                ]
            }
        },
        htmlmin:{
            dist:{
                options:{
                    removeComments:true,//remove qualquer comentario que tiver no html
                    collapseWhitespace:true //fz com que todo espaço em branco seja apagado;
                },
                files:{
//aqui temos um conceito interessante, faremos duas coisas com o html no ambiente de produção, a primeira será fazer a minificação
//1-minificação, 2-substituição;
                    'prebuild/index.html': 'src/index.html'
}
            }
        },
        clean:['prebuild'],//dentro desse array colocamos a pasta que queremos deletar, que no caso é a prebuild;
        uglify:{
            target:{
                files:{
                    'dist/scripts/main.min.js':'src/scripts/main.js'
                }
            }
        }
    })

grunt.loadNpmTasks('grunt-contrib-less');
grunt.loadNpmTasks('grunt-contrib-watch');
grunt.loadNpmTasks('grunt-replace')
grunt.loadNpmTasks('grunt-contrib-htmlmin');
grunt.loadNpmTasks('grunt-contrib-clean');
grunt.loadNpmTasks('grunt-contrib-uglify');



grunt.registerTask('default', ['watch']);//trocamos o conteúdo que estava aqui e colocamos o seu novo endereço;
grunt.registerTask('build', ['less:production','htmlmin:dist','replace:dist','clean','uglify']);//isto é para acessar o nivel 
}