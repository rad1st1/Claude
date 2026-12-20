// Черновики статей базы знаний. Тексты общие, без конкретных цифр и сроков:
// их нужно проверить и дополнить специалисту (см. флаг draftContent в config.mjs).

export const ARTICLES = [
  {
    slug: 'what-is-perforation',
    services: ['perforation'],
    t: {
      uk: {
        title: 'Що таке перфорація шкіри та де її застосовують',
        summary: 'Коротко про те, навіщо робити отвори у шкірі та алькантарі.',
        body: [
          'Перфорація — це отвори, виконані в матеріалі за певним малюнком. Вони можуть бути суто декоративними, а також покращувати вентиляцію виробу.',
          'Перфорацію застосовують у виробах із шкіри та алькантари: автомобільних салонах, меблях, одязі, взутті та аксесуарах.',
          'Малюнок може бути стандартним або фігурним. Для фігурного малюнка потрібен макет, який ми можемо підготувати разом із вами.',
        ],
      },
      ru: {
        title: 'Что такое перфорация кожи и где её применяют',
        summary: 'Коротко о том, зачем делать отверстия в коже и алькантаре.',
        body: [
          'Перфорация — это отверстия, выполненные в материале по определённому рисунку. Они могут быть чисто декоративными, а также улучшать вентиляцию изделия.',
          'Перфорацию применяют в изделиях из кожи и алькантары: автомобильных салонах, мебели, одежде, обуви и аксессуарах.',
          'Рисунок может быть стандартным или фигурным. Для фигурного рисунка нужен макет, который мы можем подготовить вместе с вами.',
        ],
      },
      en: {
        title: 'What is leather perforation and where is it used',
        summary: 'A short overview of why holes are made in leather and alcantara.',
        body: [
          'Perforation is a set of holes made in a material in a pattern. The holes can be purely decorative and can also improve ventilation of the product.',
          'Perforation is used in leather and alcantara products: car interiors, furniture, clothing, footwear and accessories.',
          'The pattern can be standard or figured. A figured pattern needs a layout, which we can prepare together with you.',
        ],
      },
    },
  },
  {
    slug: 'choosing-perforation-pattern',
    services: ['perforation'],
    t: {
      uk: {
        title: 'Як обрати малюнок перфорації',
        summary: 'Стандартний малюнок, фігурна перфорація та її поєднання зі строчкою.',
        body: [
          'Стандартний малюнок — це готовий регулярний візерунок. Його зазвичай швидше погодити та підготувати.',
          'Фігурна перфорація виконується за вашим макетом: це можуть бути логотипи, орнаменти та складні форми.',
          'Якщо потрібен додатковий декор, фігурну перфорацію можна поєднати зі строчкою. Для такого варіанту в калькуляторі є окремий вид.',
        ],
      },
      ru: {
        title: 'Как выбрать рисунок перфорации',
        summary: 'Стандартный рисунок, фигурная перфорация и её сочетание со строчкой.',
        body: [
          'Стандартный рисунок — это готовый регулярный узор. Его обычно быстрее согласовать и подготовить.',
          'Фигурная перфорация выполняется по вашему макету: это могут быть логотипы, орнаменты и сложные формы.',
          'Если нужен дополнительный декор, фигурную перфорацию можно совместить со строчкой. Для такого варианта в калькуляторе есть отдельный вид.',
        ],
      },
      en: {
        title: 'How to choose a perforation pattern',
        summary: 'Standard pattern, figured perforation and combining it with stitching.',
        body: [
          'A standard pattern is a ready-made regular design. It is usually quicker to agree on and prepare.',
          'Figured perforation is made from your layout: it can be logos, ornaments and complex shapes.',
          'If you want extra decoration, figured perforation can be combined with stitching. The calculator has a separate option for this.',
        ],
      },
    },
  },
  {
    slug: 'stitching-basics',
    services: ['stitching'],
    t: {
      uk: {
        title: 'Строчка по шкірі: що потрібно знати',
        summary: 'Як працює розрахунок і чому тип шва не впливає на ціну.',
        body: [
          'Декоративна строчка прикрашає панелі зі шкіри та алькантари. Вона може покривати всю поверхню або повторювати візерунок.',
          'Вартість строчки рахується за площею в квадратних метрах. Прямий чи декоративний шов — на розрахунок не впливає.',
          'Строчку можна поєднати з фігурною перфорацією — у такому разі скористайтеся відповідним видом у калькуляторі перфорації.',
        ],
      },
      ru: {
        title: 'Строчка по коже: что нужно знать',
        summary: 'Как работает расчёт и почему тип шва не влияет на цену.',
        body: [
          'Декоративная строчка украшает панели из кожи и алькантары. Она может покрывать всю поверхность или повторять узор.',
          'Стоимость строчки считается по площади в квадратных метрах. Прямой или декоративный шов — на расчёт не влияет.',
          'Строчку можно совместить с фигурной перфорацией — в этом случае воспользуйтесь соответствующим видом в калькуляторе перфорации.',
        ],
      },
      en: {
        title: 'Stitching on leather: what you need to know',
        summary: 'How the estimate works and why the stitch type does not affect the price.',
        body: [
          'Decorative stitching decorates leather and alcantara panels. It can cover the whole surface or follow a pattern.',
          'The cost of stitching is calculated by area in square metres. A straight or decorative seam does not change the estimate.',
          'Stitching can be combined with figured perforation. In that case use the matching option in the perforation calculator.',
        ],
      },
    },
  },
  {
    slug: 'leather-or-alcantara',
    services: ['stitching', 'perforation', 'embroidery'],
    t: {
      uk: {
        title: 'Натуральна шкіра чи алькантара: що обрати',
        summary: 'Чим відрізняються матеріали та як це враховується в калькуляторі.',
        body: [
          'Ми працюємо з натуральною шкірою та алькантарою. У калькуляторах перфорації, строчки та вишивки матеріал обирається окремо.',
          'Матеріал може впливати на вартість роботи, тому його варто вказати в заявці.',
          'Двоєння виконується лише для натуральної шкіри, тому в калькуляторі двоєння вибору матеріалу немає.',
        ],
      },
      ru: {
        title: 'Натуральная кожа или алькантара: что выбрать',
        summary: 'Чем отличаются материалы и как это учитывается в калькуляторе.',
        body: [
          'Мы работаем с натуральной кожей и алькантарой. В калькуляторах перфорации, строчки и вышивки материал выбирается отдельно.',
          'Материал может влиять на стоимость работы, поэтому его стоит указать в заявке.',
          'Двоение выполняется только для натуральной кожи, поэтому в калькуляторе двоения выбора материала нет.',
        ],
      },
      en: {
        title: 'Natural leather or alcantara: which to choose',
        summary: 'How the materials differ and how that is reflected in the calculator.',
        body: [
          'We work with natural leather and alcantara. In the perforation, stitching and embroidery calculators the material is chosen separately.',
          'The material can affect the cost of the work, so it is worth stating it in your request.',
          'Splitting is done for natural leather only, so the splitting calculator has no material choice.',
        ],
      },
    },
  },
  {
    slug: 'embroidery-on-leather',
    services: ['embroidery'],
    t: {
      uk: {
        title: 'Вишивка на шкірі: логотипи та візерунки',
        summary: 'Від чого залежить вартість вишивки.',
        body: [
          'Вишивка дозволяє нанести на шкіру або алькантару логотип, напис чи візерунок.',
          'Вартість залежить від кількості стібків і розміру вишивки. Чим складніший малюнок, тим більше стібків.',
          'Калькулятор вишивки дає орієнтовну оцінку. Точну вартість менеджер підтверджує після перегляду зразка.',
        ],
      },
      ru: {
        title: 'Вышивка на коже: логотипы и узоры',
        summary: 'От чего зависит стоимость вышивки.',
        body: [
          'Вышивка позволяет нанести на кожу или алькантару логотип, надпись или узор.',
          'Стоимость зависит от количества стежков и размера вышивки. Чем сложнее рисунок, тем больше стежков.',
          'Калькулятор вышивки даёт ориентировочную оценку. Точную стоимость менеджер подтверждает после просмотра образца.',
        ],
      },
      en: {
        title: 'Embroidery on leather: logos and patterns',
        summary: 'What the cost of embroidery depends on.',
        body: [
          'Embroidery puts a logo, lettering or pattern on leather or alcantara.',
          'The cost depends on the number of stitches and the size of the embroidery. The more complex the design, the more stitches it needs.',
          'The embroidery calculator gives an estimate. The manager confirms the exact cost after seeing your sample.',
        ],
      },
    },
  },
  {
    slug: 'preparing-artwork',
    services: ['embroidery', 'perforation'],
    t: {
      uk: {
        title: 'Як підготувати малюнок для вишивки або перфорації',
        summary: 'Що надіслати, щоб макет вдалося підготувати швидко.',
        body: [
          'Надішліть чіткий малюнок або логотип. Найкраще підходять чіткі файли з простими контурами.',
          'Вкажіть бажаний розмір і місце розташування на виробі. Для цього можна додати фото зразка до заявки.',
          'Якщо готового макета немає, відзначте в калькуляторі «Потрібне виготовлення макета» — це окрема робота.',
        ],
      },
      ru: {
        title: 'Как подготовить рисунок для вышивки или перфорации',
        summary: 'Что отправить, чтобы макет удалось подготовить быстро.',
        body: [
          'Пришлите чёткий рисунок или логотип. Лучше всего подходят чёткие файлы с простыми контурами.',
          'Укажите желаемый размер и место расположения на изделии. Для этого можно добавить фото образца к заявке.',
          'Если готового макета нет, отметьте в калькуляторе «Нужно изготовление макета» — это отдельная работа.',
        ],
      },
      en: {
        title: 'How to prepare artwork for embroidery or perforation',
        summary: 'What to send so the layout can be prepared quickly.',
        body: [
          'Send a clear picture or logo. Sharp files with simple outlines work best.',
          'State the desired size and the position on the product. You can attach a sample photo to your request for this.',
          'If you have no ready layout, tick “I need layout preparation” in the calculator. It is a separate job.',
        ],
      },
    },
  },
  {
    slug: 'what-is-leather-splitting',
    services: ['splitting'],
    t: {
      uk: {
        title: 'Що таке двоєння шкіри',
        summary: 'Навіщо розщеплювати шкіру на шари.',
        body: [
          'Двоєння — це розщеплення шкіри на шари, щоб отримати потрібну товщину.',
          'Послуга виконується лише для натуральної шкіри. Алькантара не двоїться.',
          'Вартість двоєння рахується за площею в квадратних метрах.',
        ],
      },
      ru: {
        title: 'Что такое двоение кожи',
        summary: 'Зачем расщеплять кожу на слои.',
        body: [
          'Двоение — это расщепление кожи на слои, чтобы получить нужную толщину.',
          'Услуга выполняется только для натуральной кожи. Алькантара не двоится.',
          'Стоимость двоения считается по площади в квадратных метрах.',
        ],
      },
      en: {
        title: 'What is leather splitting',
        summary: 'Why leather is split into layers.',
        body: [
          'Splitting divides leather into layers to reach the thickness you need.',
          'The service is available for natural leather only. Alcantara is not split.',
          'The cost of splitting is calculated by area in square metres.',
        ],
      },
    },
  },
  {
    slug: 'how-to-prepare-a-request',
    services: ['perforation', 'stitching', 'embroidery', 'splitting'],
    t: {
      uk: {
        title: 'Як правильно оформити заявку',
        summary: 'Що вказати та яке фото додати до заявки.',
        body: [
          'Скористайтеся калькулятором на сторінці потрібної послуги: параметри розрахунку автоматично потраплять у заявку.',
          'Додайте фото зразка: до трьох файлів у форматі JPG, PNG або WebP. Це допоможе менеджеру швидше зрозуміти завдання.',
          'Залиште телефон або email, щоб ми могли зв’язатися з вами та уточнити деталі.',
        ],
      },
      ru: {
        title: 'Как правильно оформить заявку',
        summary: 'Что указать и какое фото добавить к заявке.',
        body: [
          'Воспользуйтесь калькулятором на странице нужной услуги: параметры расчёта автоматически попадут в заявку.',
          'Добавьте фото образца: до трёх файлов в формате JPG, PNG или WebP. Это поможет менеджеру быстрее понять задачу.',
          'Оставьте телефон или email, чтобы мы могли связаться с вами и уточнить детали.',
        ],
      },
      en: {
        title: 'How to prepare a request',
        summary: 'What to state and which photo to attach to your request.',
        body: [
          'Use the calculator on the page of the service you need: the estimate parameters go into the request automatically.',
          'Attach photos of your sample: up to three files in JPG, PNG or WebP format. It helps the manager understand the task faster.',
          'Leave a phone number or email so we can contact you and clarify the details.',
        ],
      },
    },
  },
];
