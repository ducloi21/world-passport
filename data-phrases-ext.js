// Additional offline travel phrases. Each row follows the same eight prompts.
// A slash-free tilde separates native text and an optional reading guide.
const EXT_COUNTRY_LANG = {
  '616':'pl','203':'cs','703':'sk','348':'hu','642':'ro','498':'ro','191':'hr','705':'sl',
  '688':'sr','100':'bg','804':'uk','300':'el','196':'el','752':'sv','208':'da','578':'nb',
  '246':'fi','352':'is','233':'et','428':'lv','440':'lt','020':'ca','104':'my','524':'ne',
  '496':'mn','404':'sw','834':'sw','710':'af','376':'he','364':'fa','050':'bn',
  '608':'tl','356':'hi','528':'nl','040':'de'
};
(() => {
  const prompts = [
    ['greet','Xin chào','hello'],
    ['greet','Nhà vệ sinh ở đâu?','wc toilet'],
    ['food','Cho tôi xem thực đơn nhé','menu'],
    ['food','Cho tôi một ít nước','water'],
    ['pay','Tôi có thể trả bằng thẻ không?','card'],
    ['hotel','Tôi đã đặt phòng','booking reservation'],
    ['transit','Nhà ga ở đâu?','station train'],
    ['help','Xin hãy giúp tôi','help']
  ];
  const editions = [
    ['pl-PL','🇵🇱','Ba Lan','Polish Polska','Dzień dobry!|Gdzie jest toaleta?|Poproszę menu.|Poproszę wodę.|Czy mogę zapłacić kartą?|Mam rezerwację pokoju.|Gdzie jest dworzec kolejowy?|Proszę mi pomóc.'],
    ['cs-CZ','🇨🇿','Séc','Czech Česko','Dobrý den!|Kde jsou toalety?|Jídelní lístek, prosím.|Vodu, prosím.|Mohu platit kartou?|Mám rezervovaný pokoj.|Kde je nádraží?|Pomozte mi, prosím.'],
    ['sk-SK','🇸🇰','Slovak','Slovakia Slovensko','Dobrý deň!|Kde sú toalety?|Jedálny lístok, prosím.|Vodu, prosím.|Môžem platiť kartou?|Mám rezervovanú izbu.|Kde je železničná stanica?|Pomôžte mi, prosím.'],
    ['hu-HU','🇭🇺','Hungary','Hungarian Magyar','Jó napot kívánok!|Hol van a mosdó?|Kérem az étlapot.|Kérek egy kis vizet.|Fizethetek kártyával?|Van szobafoglalásom.|Hol van a vasútállomás?|Kérem, segítsen!'],
    ['ro-RO','🇷🇴','Romania','Romanian România Moldova','Bună ziua!|Unde este toaleta?|Meniul, vă rog.|Apă, vă rog.|Pot plăti cu cardul?|Am o rezervare pentru o cameră.|Unde este gara?|Vă rog să mă ajutați.'],
    ['hr-HR','🇭🇷','Croatia','Croatian Hrvatska','Dobar dan!|Gdje je toalet?|Jelovnik, molim.|Vode, molim.|Mogu li platiti karticom?|Imam rezervaciju za sobu.|Gdje je željeznički kolodvor?|Molim vas, pomozite mi.'],
    ['sl-SI','🇸🇮','Slovenia','Slovenian Slovenija','Dober dan!|Kje je stranišče?|Jedilni list, prosim.|Vodo, prosim.|Lahko plačam s kartico?|Imam rezervirano sobo.|Kje je železniška postaja?|Prosim, pomagajte mi.'],
    ['sr-RS','🇷🇸','Serbia','Serbian Srbija','Dobar dan!|Gde je toalet?|Jelovnik, molim.|Vode, molim.|Mogu li da platim karticom?|Imam rezervaciju za sobu.|Gde je železnička stanica?|Molim vas, pomozite mi.'],
    ['bg-BG','🇧🇬','Bulgaria','Bulgarian България','Добър ден!~Dobŭr den!|Къде е тоалетната?~Kŭde e toaletnata?|Менюто, моля.~Menyuto, molya.|Вода, моля.~Voda, molya.|Мога ли да платя с карта?~Moga li da platya s karta?|Имам резервация за стая.~Imam rezervatsiya za staya.|Къде е гарата?~Kŭde e garata?|Моля, помогнете ми.~Molya, pomognete mi.'],
    ['uk-UA','🇺🇦','Ukraina','Ukrainian Ukraine','Добрий день!~Dobryi den!|Де туалет?~De tualet?|Меню, будь ласка.~Meniu, bud laska.|Води, будь ласка.~Vody, bud laska.|Можна оплатити карткою?~Mozhna oplatyty kartkoiu?|У мене заброньовано номер.~U mene zabronovano nomer.|Де залізничний вокзал?~De zaliznychnyi vokzal?|Допоможіть мені, будь ласка.~Dopomozhit meni, bud laska.'],
    ['el-GR','🇬🇷','Hy Lạp','Greece Greek Síp','Καλημέρα!~Kaliméra!|Πού είναι η τουαλέτα;~Poú íne i toualéta?|Το μενού, παρακαλώ.~To menoú, parakaló.|Λίγο νερό, παρακαλώ.~Lígo neró, parakaló.|Μπορώ να πληρώσω με κάρτα;~Boró na pliróso me kárta?|Έχω κάνει κράτηση για δωμάτιο.~Écho káni krátisi ya domátio.|Πού είναι ο σταθμός των τρένων;~Poú íne o stathmós ton trénon?|Βοηθήστε με, παρακαλώ.~Voithíste me, parakaló.'],
    ['sv-SE','🇸🇪','Thụy Điển','Swedish Sweden Sverige','Hej!|Var ligger toaletten?|Menyn, tack.|Lite vatten, tack.|Kan jag betala med kort?|Jag har bokat ett rum.|Var ligger tågstationen?|Kan du hjälpa mig?'],
    ['da-DK','🇩🇰','Đan Mạch','Danish Danmark Denmark','Hej!|Hvor er toilettet?|Menukortet, tak.|Lidt vand, tak.|Kan jeg betale med kort?|Jeg har bestilt et værelse.|Hvor ligger togstationen?|Vil du hjælpe mig?'],
    ['nb-NO','🇳🇴','Na Uy','Norwegian Norway Bokmål Norge','Hei!|Hvor er toalettet?|Menyen, takk.|Litt vann, takk.|Kan jeg betale med kort?|Jeg har bestilt et rom.|Hvor er togstasjonen?|Kan du hjelpe meg?'],
    ['fi-FI','🇫🇮','Phần Lan','Finnish Finland Suomi','Hei!|Missä on WC?|Ruokalista, kiitos.|Vähän vettä, kiitos.|Voinko maksaa kortilla?|Olen varannut huoneen.|Missä on rautatieasema?|Voisitteko auttaa minua?'],
    ['is-IS','🇮🇸','Iceland','Icelandic Ísland','Góðan daginn!|Hvar er salernið?|Matseðilinn, takk.|Vatn, takk.|Get ég borgað með korti?|Ég á bókað herbergi.|Hvar er lestarstöðin?|Geturðu hjálpað mér?'],
    ['et-EE','🇪🇪','Estonia','Estonian Eesti','Tere!|Kus on tualett?|Palun menüüd.|Palun vett.|Kas ma saan kaardiga maksta?|Mul on tuba broneeritud.|Kus on raudteejaam?|Palun aidake mind.'],
    ['lv-LV','🇱🇻','Latvia','Latvian Latvija','Labdien!|Kur ir tualete?|Lūdzu, ēdienkarti.|Lūdzu, ūdeni.|Vai varu maksāt ar karti?|Man ir rezervēts numurs.|Kur ir dzelzceļa stacija?|Lūdzu, palīdziet man.'],
    ['lt-LT','🇱🇹','Litva','Lithuania Lithuanian Lietuva','Laba diena!|Kur yra tualetas?|Prašau meniu.|Prašau vandens.|Ar galiu mokėti kortele?|Turiu kambario rezervaciją.|Kur yra geležinkelio stotis?|Prašau man padėti.'],
    ['ca-ES','🇦🇩','Catalan','Andorra Barcelona Catalunya Català','Bon dia!|On és el lavabo?|La carta, si us plau.|Una mica d’aigua, si us plau.|Puc pagar amb targeta?|Tinc una habitació reservada.|On és l’estació de tren?|Em podeu ajudar, si us plau?'],
    ['yue-HK','🇭🇰','Quảng Đông','Cantonese Hong Kong Hồng Kông Macau Quảng Châu','你好！~Nei5 hou2!|洗手間喺邊度？~Sai2 sau2 gaan1 hai2 bin1 dou6?|唔該，俾張餐牌我。~M4 goi1, bei2 zoeng1 caan1 paai4 ngo5.|唔該，俾杯水我。~M4 goi1, bei2 bui1 seoi2 ngo5.|可唔可以碌卡？~Ho2 m4 ho2 ji5 luk1 kaat1?|我訂咗房。~Ngo5 deng6 zo2 fong2.|火車站喺邊度？~Fo2 ce1 zaam6 hai2 bin1 dou6?|唔該，幫下我。~M4 goi1, bong1 haa5 ngo5.'],
    ['my-MM','🇲🇲','Myanmar','Burmese Miến Điện','မင်္ဂလာပါ။~Mingalaba.|အိမ်သာ ဘယ်မှာလဲ။~Ein tha be hma le?|မီနူး ပေးပါ။~Menu pe ba.|ရေနည်းနည်း ပေးပါ။~Ye ne ne pe ba.|ကတ်နဲ့ ပေးလို့ရလား။~Kat ne pe lo ya la?|အခန်း ကြိုတင်မှာထားပါတယ်။~A khan kyo tin hma hta ba de.|ဘူတာရုံ ဘယ်မှာလဲ။~Bu ta yon be hma le?|ကူညီပေးပါ။~Ku nyi pe ba.'],
    ['ne-NP','🇳🇵','Nepal','Nepali नेपाल','नमस्ते!~Namaste!|शौचालय कहाँ छ?~Shauchalaya kahã chha?|मेनु दिनुहोस्।~Menu dinuhos.|अलिकति पानी दिनुहोस्।~Alikati pani dinuhos.|कार्डबाट तिर्न मिल्छ?~Kardabata tirna milchha?|मैले कोठा बुक गरेको छु।~Maile kotha buk gareko chhu.|रेल स्टेसन कहाँ छ?~Rel stesan kahã chha?|कृपया मलाई मद्दत गर्नुहोस्।~Kripaya malai maddat garnuhos.'],
    ['mn-MN','🇲🇳','Mông Cổ','Mongolia Mongolian Монгол','Сайн байна уу?~Sain baina uu?|Ариун цэврийн өрөө хаана вэ?~Ariun tsevriin öröö khaana ve?|Цэсээ өгнө үү.~Tsesee ögnö üü.|Ус өгнө үү.~Us ögnö üü.|Картаар төлж болох уу?~Kartaar tölzh bolokh uu?|Би өрөө захиалсан.~Bi öröö zakhialsan.|Галт тэрэгний буудал хаана вэ?~Galt teregnii buudal khaana ve?|Надад туслаач.~Nadad tuslaach.'],
    ['sw-KE','🇰🇪','Swahili','Kenya Tanzania Kiswahili','Habari!|Choo kiko wapi?|Naomba menyu.|Naomba maji kidogo.|Naweza kulipa kwa kadi?|Nimeweka nafasi ya chumba.|Stesheni ya treni iko wapi?|Tafadhali nisaidie.'],
    ['af-ZA','🇿🇦','Afrikaans','Nam Phi South Africa','Hallo!|Waar is die toilet?|Die spyskaart, asseblief.|’n Bietjie water, asseblief.|Kan ek met ’n kaart betaal?|Ek het ’n kamer bespreek.|Waar is die treinstasie?|Help my asseblief.'],
    ['he-IL','🇮🇱','Do Thái','Hebrew Israel','שלום!~Shalom!|איפה השירותים?~Eifo ha-sherutim?|תפריט בבקשה.~Tafrit bevakasha.|קצת מים בבקשה.~Ktsat mayim bevakasha.|אפשר לשלם בכרטיס?~Efshar leshalem bekartis?|הזמנתי חדר.~Hizmanti kheder.|איפה תחנת הרכבת?~Eifo takhanat harakevet?|אפשר לקבל עזרה בבקשה?~Efshar lekabel ezra bevakasha?'],
    ['fa-IR','🇮🇷','Ba Tư','Persian Farsi Iran','سلام!~Salâm!|دستشویی کجاست؟~Dastshuyi kojâst?|لطفاً منو را بدهید.~Lotfan menu râ bedehid.|کمی آب لطفاً.~Kami âb lotfan.|می‌توانم با کارت پرداخت کنم؟~Mitavânam bâ kârt pardâkht konam?|اتاق رزرو کرده‌ام.~Otâgh rezerv karde-am.|ایستگاه قطار کجاست؟~Istgâh-e ghatâr kojâst?|لطفاً به من کمک کنید.~Lotfan be man komak konid.'],
    ['bn-BD','🇧🇩','Bengal','Bangla Bengali Bangladesh','নমস্কার!~Nomoshkar!|শৌচাগার কোথায়?~Shouchagar kothay?|মেনুটা দিন, দয়া করে।~Menuta din, doya kore.|একটু পানি দিন।~Ektu pani din.|কার্ডে কি টাকা দিতে পারি?~Karde ki taka dite pari?|আমি ঘর বুক করেছি।~Ami ghor buk korechhi.|রেলস্টেশন কোথায়?~Relsteshon kothay?|দয়া করে আমাকে সাহায্য করুন।~Doya kore amake shahajjo korun.']
  ];
  for (const [speech,flag,name,kw,line] of editions) {
    const id = speech.split('-')[0];
    const language = {id,flag,name,speech,kw};
    LANG_LIST.push(language);
    LANG_BY_ID[id] = language;
    line.split('|').forEach((item,index) => {
      const [native,py=''] = item.split('~');
      const [cat,vi,terms] = prompts[index];
      PHRASES.push({id:`ext_${id}_${index+1}`,lang:id,cat,vi,native,py,hint:'',kw:terms});
    });
  }
})();

