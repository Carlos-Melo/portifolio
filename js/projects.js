/**
 * Cada projeto responde, nesta ordem, as perguntas que quem lê faz:
 *   - tagline ....... o que é isso, em uma linha, em linguagem de gente
 *   - status ........ em que pé está (aparece no badge do card)
 *   - problem ....... quem sofria com o quê antes de existir
 *   - solution ...... o que você construiu
 *   - decisions ..... as decisões técnicas que te diferenciam  <- a parte que importa
 *   - result ........ o que mudou (opcional)
 *   - links ......... o que dá pra clicar (use null no que não tiver)
 */

export const projects = [
    {
        id: 'gosto',
        title: 'Gostô',
        tagline: 'Avaliação de restaurantes, cafeterias e parques',
        status: 'Em testes',
        period: '2026',
        role: 'Projeto pessoal — full stack',

        problem: 'O Google Maps trata cada lugar como uma avaliação pública e única, uma nota, um comentário, agregados de estranhos. Faltava um lugar pra guardar a sua história com cada lugar, quantas vezes você foi, quanto gastou, quanto esperou, o que achou em cada ida. O Gostô nasceu pra ser esse diário pessoal de lugares visitados, não um site de reviews.',

        solution: 'Um app mobile onde cada ida a um restaurante, bar, cafeteria ou parque vira um registro seu, com data, gasto, tempo de espera, observações e notas por critério. O lugar é compartilhado entre todos os usuários, a experiência de cada visita é individual e pode se repetir ao longo do tempo. Tem busca, favoritos e preenchimento do endereço pela localização atual.',

        decisions: [
            'Lugar compartilhado, experiência individual: um restaurante existe uma vez no sistema e todos registram visitas nele, mas cada visita (data, gasto, espera, observações e notas) pertence a quem a fez. Isso separa "o lugar" da "experiência", algo que uma avaliação pública única não captura.',
            'Avaliação por critério (comida, atendimento, ambiente, custo-benefício) em vez de uma nota só, com a média calculada e gravada no banco (COUNT/AVG) a cada nova visita, leitura barata, sem recalcular a cada consulta.',
            'Busca de lugares tolerante a acento e digitação (unaccent + pg_trgm), pra "hamburgeria do joao" encontrar "Hamburgueria do João" e evitar cadastro duplicado do mesmo lugar.',
            'Geolocalização no cadastro: um botão pega as coordenadas pelo Capacitor e resolve o endereço via Nominatim (OpenStreetMap), a cidade é confirmada no backend pelo código IBGE, com fallback por nome e UF.',
            'Autenticação com JWT de vida curta mais refresh token (sessão única por usuário), um interceptor no front renova o access automaticamente ao expirar, sem jogar o usuário pro login.',
            'Backend em monólito modular com fronteiras explícitas entre módulos, frontend em camadas (data, store com signals, páginas e componentes), com stores escopados por rota.',
            'Fotos decididas para armazenamento de objetos (S3), guardando só a URL no banco em vez de BLOB, mantém o banco leve e o servidor fora do caminho de servir imagem (recurso planejado).'
        ],

        result: 'App funcional em fase de testes com usuários reais, publicado em infraestrutura própria na AWS (domínio e HTTPS) e empacotado para Android com Capacitor.',

        technologies: [
            'Angular 21',
            'Angular Material',
            'TypeScript',
            'Capacitor (Android)',
            'Java 25',
            'Spring Boot 4',
            'Spring Data JPA',
            'PostgreSQL 18',
            'Flyway',
            'Spring Security + JWT',
            'Docker',
            'AWS (EC2, ECR)',
            'Caddy',
            'OpenStreetMap / Nominatim'
        ],

        links: {
            repo: null,
            demo: null,
            store: null
        },

        images: [
            'assets/images/projects/gosto/01.webp',
            'assets/images/projects/gosto/02.webp',
            'assets/images/projects/gosto/03.webp',
            'assets/images/projects/gosto/04.webp',
            'assets/images/projects/gosto/05.webp',
            'assets/images/projects/gosto/06.webp',
            'assets/images/projects/gosto/07.webp'
        ]
    }
];