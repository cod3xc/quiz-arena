(window.BUILTIN_THEORY = window.BUILTIN_THEORY || []).unshift({"title":"Утренняя экспресс-шпора перед файналом + ТОП-10 твоих ловушек","subtitle":"Всё самое главное простыми словами: chmod/umask, подсети, папки, редиректы, команды, шорткаты, RHEL 10 (включая V6)","sections":[{"title":"1. Личный ТОП-10 ловушек (на чём ты терял баллы в V1–V5)","badge":"Утром прочитать","bullets":["**`load average` читается СПРАВА НАЛЕВО!** `6.40, 4.10, 2.00` = **1 мин, 5 мин, 15 мин** → было `2.00` → стало `6.40` → **РАСТЁТ!** Первое \u003e последнего = растёт 📈; первое \u003c последнего = падает 📉. Дели 1-е число на число CPU (`\u003e 1` на ядро = очередь).","**Редиректы `2\u003e` vs `\u0026\u003e` vs `tee`:** скрыть **только ошибки** = `2\u003e /dev/null` (`\u0026\u003e` скроет всё!). На экран **и** в файл = только **`| tee`** (`2\u003e\u00261 | tee` для обоих потоков). `2\u003e\u00261` для файла **ВСЕГДА в конце** (`\u003e file 2\u003e\u00261`, а `2\u003e\u00261 \u003e file` — ЛОЖЬ!).","**`usermod -aG` vs `-G`:** `-G` без `-a` **СТИРАЕТ** все остальные доп. группы! Всегда **`usermod -aG wheel user`**. `-g` (маленькая) = primary, `-G` = supplementary. `gpasswd -d user grp` убирает только из группы (аккаунт НЕ удаляет!). `userdel` без `-r` оставляет `/home`.","**`rpm` и `Flatpak`:** по имени **установленного** пакета → `-qa` (все), `-qi` (инфо), `-ql` (файлы), `-qc` (конфиги), `-qd` (доки). По **пути к файлу** → **`rpm -qf /etc/...`** (чей файл?), **`rpm -qpi ./file.rpm`** (инфо **неустановленного** `.rpm`!). В Flatpak: **`flatpak remotes`** = список реп, **`flatpak list`** = установленные приложения (`dnf` Flatpak не ставит!).","**Ссылки `ln` vs `ln -s`:** **Hard (`ln`)** = один inode, тип `-`, счётчик ссылок растёт (`2`), **НЕЛЬЗЯ** на папки и другие диски. **Soft (`ln -s`)** = свой inode, тип **`l`**, **МОЖНО** на папки и другие диски, при удалении цели ломается.","**Права `3770`, `T`, `X`, `umask`, удаление:** `4` = SUID (`-rwsr-xr-x`, буква `s` у владельца), `2` = SGID (наследовать группу), `1` = Sticky (`t`/`T` **в самом конце**, не удалять чужое) → `2 + 1 = 3` → **`3770`**. Большая `T` в `drwxrws--T` = нет `x` у `others`. Заглавная **`X`** (`chmod -R g+X`) = `x` только папкам. Зайти (`cd`) = бит **`x`**. Удалить чужой файл можно, если у тебя `rwx` на **родительскую папку** и нет sticky bit!","**Кавычки и `{...}` vs `[...]`:** в пустой папке `touch f[1-3].txt` **НЕ сработает** (нужны фигурные `touch f{1..3}.txt` **без кавычек**!). Одинарные `\u0027...\u0027` блокируют ВСЁ; двойные `\"...\"` раскрывают `$VAR` и `$(cmd)`, но блокируют `{1..3}`.","**Сети и `nmcli`:** `nmcli con mod` **не применяется**, пока не сделаешь **`nmcli con up \u003cprofile\u003e`**! После ручной правки `.nmconnection` в `vim` → `nmcli con reload`, потом `nmcli con up`. `nmcli con down` просто опускает соединение (файл профиля НЕ удаляет!). Второй IP = **`+ipv4.addresses`** (без `+` старый сотрётся!). В `ss -tln` видишь `127.0.0.1:80` → слушает только loopback; `0.0.0.0:8080` → не тот порт!","**SSH:** приватный ключ (`~/.ssh/id_ed25519`) **НИКОГДА** не копируют на сервер и держат с правами **`600`** (`~/.ssh` = `700`). Публичный ключ копируют через **`ssh-copy-id user@host`** в `~/.ssh/authorized_keys`. Сменился ключ сервера (`HOST IDENTIFICATION HAS CHANGED`) → **`ssh-keygen -R host`**. Файлы в **`/etc/ssh/sshd_config.d/*.conf`** перебивают `/etc/ssh/sshd_config` (`Include` вверху + **first-match-wins**)!","**Пакеты, диски и сервисы:** репы DNF лежат в `/etc/yum.repos.d/` (именно `yum`, проверять через `dnf repolist`, НЕ `systemctl status dnf`!); `gpgcheck=0` в проде НЕ рекомендуется; `systemctl disable` без `--now` НЕ останавливает сервис; `systemctl reload` НЕ меняет PID; `systemctl mask` делает симлинк на **`/dev/null`** — сначала `systemctl unmask`, потом `enable --now`; `locate` быстрее `find`, но не видит новые файлы до **`updatedb`**; `mount` поверх непустой папки файлы временно **скрывает** (НЕ удаляет!); **`/dev/vdb3`** = `b` (2-й диск), `3` (3-й раздел)."]},{"title":"2. `chmod` и `umask` за 10 секунд","badge":"Утром прочитать","bullets":["Позиции: `[Владелец] [Группа] [Чужие]`. В каждой: **`r=4`, `w=2`, `x=1`**.","`rwx`=**7**, `rw-`=**6**, `r-x`=**5**, `r--`=**4**, `---`=**0**. Пример: `rwxr-x---` = **`750`**.","**4-я цифра спереди:** `4`=SUID (`passwd`), `2`=SGID (наследование группы на папке), `1`=Sticky (нельзя удалять чужие файлы), **`3` = `2+1` (SGID + Sticky → `3770`)**.","**`umask`** = вычитаем из `666` (файлы) и `777` (папки):","`0022` → файл `644` (`rw-r--r--`, группа НЕ пишет), папка `755`","`0002` → файл `664` (`rw-rw-r--`, группа пишет), папка `775`","`0007` → файл `660` (`rw-rw----`, группа пишет, чужим `0`), папка `770`","`0027` → файл `640` (`rw-r-----`), папка `750`"]},{"title":"3. IP-подсети (делим `256` пополам) и IPv6","badge":"Утром прочитать","bullets":["`/16` · — · `255.255.0.0` · `65 534` · `172.18.0.0 – 172.18.255.255`","`/24` · `256` · `255.255.255.0` · `254` · `.0 – .255` (совпадают 1-е три числа!)","`/25` · `128` · `255.255.255.128` · `126` · `0–127`, `128–255`","`/26` · `64` · `255.255.255.192` · `62` · `0–63`, `64–127`, `128–191`, `192–255`","`/27` · `32` · `255.255.255.224` · `30` · `0–31`, `32–63`, `64–95`...","`/28` · `16` · `255.255.255.240` · `14` · `0–15`, `16–31`, `32–47`...","**1-е число куска** = сеть, **последнее** = broadcast — **хостам выдавать нельзя!**","**IPv4** = `32` бита; **IPv6** = `128` бит; **`::` допустимо только ОДИН раз** (`2001:db8::7::2` — невалиден!). `multicast` = отправка группе подписанных узлов."]},{"title":"4. Все папки Linux и главные конфиги `/etc`","badge":"Утром прочитать","bullets":["**Корень `/`:** `/etc` (конфиги), `/var` (меняющиеся данные: `/var/log`, `/var/www/html`), `/boot` (ядро + загрузчик), `/usr` (программы/библиотеки; `/bin`, `/sbin`, `/lib` — симлинки туда), `/run` (PID/сокеты в RAM до ребута), `/dev` (диски `/dev/sda`, `/dev/vdb3`, `/dev/null`), `/mnt` (ручное монтирование), `/media` (авто-монтирование), `/srv` (общие рабочие папки), `/tmp` (временные файлы, `1777`), `/home` (юзеры), `/root` (домашка root), `/proc` (`/proc/cpuinfo`), `/opt` (сторонний софт).","**Внутри `/etc`:**","`/etc/passwd` (юзеры, `x`, читают все) · `/etc/shadow` (хэши, только root) · `/etc/group` (доп. группы) · `/etc/login.defs` (дефолты) · `/etc/skel` (шаблоны `.bashrc`) · `/etc/sudoers.d/` (`visudo -f`).","`/etc/yum.repos.d/*.repo` (репы DNF!).","`/etc/NetworkManager/system-connections/*.nmconnection` (профили `nmcli`).","`/etc/hostname` (`hostnamectl hostname`) · `/etc/hosts` (локально до DNS, без ребута) · `/etc/resolv.conf` (управляет NM) · `/etc/nsswitch.conf` (`files dns`).","`/etc/ssh/sshd_config` + `/etc/ssh/sshd_config.d/*.conf` + `/etc/ssh/ssh_host_*`.","`/etc/systemd/system/multi-user.target.wants/` (симлинки `systemctl enable`)."]},{"title":"5. Редиректы — «Два крана» (`1` = норма, `2` = ошибки)","badge":"Утром прочитать","bullets":["`\u003e` перезапись `1`, `\u003e\u003e` дописать `1` · `2\u003e` / `2\u003e\u003e` **только ошибки (`2`)** · `2\u003e /dev/null` выкинуть ошибки, оставить норму на экране.","`\u0026\u003e` / `\u003e f 2\u003e\u00261` — **оба крана** (перезапись) · `\u0026\u003e\u003e` / `\u003e\u003e f 2\u003e\u00261` — **оба крана** (дописать). *(`2\u003e\u00261 \u003e f` — ЛОЖЬ!)*","`|` передаёт **только кран 1** следующей команде (`grep ... | wc -l`).","`| tee f` = на экран **и** в файл (`tee -a` дописать). Оба потока на экран и в файл: **`2\u003e\u00261 | tee f`** или **`|\u0026 tee f`**."]},{"title":"6. Команды и шорткаты по первой букве","badge":"Утром прочитать","bullets":["**RHEL 10 (F → C → R):** `Fedora` → `CentOS Stream` → `RHEL` (`BaseOS` + `AppStream`). `rhc connect` (RHSM + Insights), `rhc status`, `rhc disconnect` (НЕ `rhc delete`! Регаться можно и по SSH). `subscription-manager register` (только RHSM, без Insights). Lightspeed `c \"вопрос\"` / `cmd | c` / `c -a file` (нужна сеть+рега, сама не запускает, проверяй!).","**Текст и поиск:** `grep` = `Ctrl+F` **внутри** файлов (`-i` регистр, `-v` инверсия); `wc -l` = посчитать строки; `find` = файлы **в реальном времени** (путь до флагов! `find /usr/share -size +5M -size -10M`); `locate` = по базе (`updatedb`).","**Диски:** `df` (**D**isk **F**ree: `-h` = 1024, `-H` = SI 1000) · `du -sh` (**D**isk **U**sage папок) · `lsblk -fp` (UUID, ФС, mountpoints) · `lsof`/`fuser -m` (кто держит `target is busy`).","**`chage`:** `-l` List, `-d 0` смена при входе, `-E` Expire, `-M` Max, `-m` min, `-W` Warn, `-I` Inactive.","**Процессы (`STAT`):** `R` Running, `S` Sleeping, `D` Disk I/O, `T` sTopped (`Ctrl+Z`/`SIGSTOP`), `Z` Zombie. `fork` клонирует, `exec` запускает. `kill` = `SIGTERM` (15, мягко — **можно перехватить**), `kill -9` = `SIGKILL` (9, жёстко — **нельзя перехватить**), для скрипта в `T` — **`pkill -SIGCONT`** (`systemctl` только для сервисов!), `pkill -u user`.","**Сети:** `ip addr` (IP), `ip link` (MAC, UP/DOWN), `ip route` (шлюз), `ping -c3` (3 пакета), `tracepath` (хопы), `ss -tln` (слушающие TCP). `getent hosts` (`/etc/hosts` → DNS) vs `host`/`dig` (только DNS!).","**Vim (после `Esc`):** `i` Insert, `:w` Write, `:q!` Quit без сохранения, `:wq` Write+Quit, `u` Undo, `dd` Delete line, `yy`+`p` copy/paste, `/word` поиск.","**Bash:** `Ctrl+C` Cancel, `Ctrl+Z` Zzz (пауза → `bg`/`fg`), `Ctrl+R` Reverse history, `Ctrl+L` cLear, `Ctrl+A`/`E` начало/End, `Ctrl+U`/`K` стереть до начала/конца, `Tab` дополнить, `!!` повтор, `!42` #42, `Esc+.` прошлый аргумент.","**`top`:** `Shift+P` **P**rocessor (CPU), `Shift+M` **M**emory, `Shift+H` t**H**reads, `q` quit.","**Секции `man`:** `1` команды юзера, **`5` форматы конфигов** (`/etc/passwd`), **`8` команды админа** (`useradd`, `mount`), `man -k` поиск."]}],"id":"theory-express-infs1402","tag":"🔥 Экспресс-шпора (INFS 1402)"});
(window.BUILTIN_THEORY = window.BUILTIN_THEORY || []).push(...[
  {
    id: 'theory-infs1402',
    tag: 'RHEL 10 · INFS 1402',
    title: 'System Administration 1 (RHEL 10 / RH124)',
    subtitle: 'Полный конспект под Part A, Part B (all-or-nothing) и Part C (кейсы)',
    sections: [
      {
        title: '1. Экосистема RHEL 10, регистрация, Lightspeed и Help',
        badge: 'RHEL 10',
        bullets: [
          '**Цепочка релизов:** `Fedora` (новые фичи) → `CentOS Stream` (стабилизация) → `RHEL` (продакшн). Основные репы RHEL 10: `BaseOS` и `AppStream`.',
          '**Регистрация:** `rhc connect` регистрирует систему в RHSM **и сразу** подключает Red Hat Insights (можно с `--activation-key` и `--organization`). `rhc status` — проверка, `rhc disconnect` — отключение (НЕ `rhc delete`!).',
          '**Отличие `subscription-manager`:** `subscription-manager register` регистрирует только в RHSM; для Insights нужна отдельная команда `insights-client --register`.',
          '**Lightspeed CLI (`c`):** `c "вопрос"`, можно передавать вывод через pipe (`cmd | c "explain"`) или прикреплять файл (`c -a /path/file "..."`). Работает **только с сетью и регистрацией**, ничего само не запускает — ответы всегда проверяй!',
          '**Секции `man`:** `man 1` — команды юзера (`passwd`), **`man 5`** — форматы конфигов (`/etc/passwd`, `/etc/shadow`), **`man 8`** — команды админа (`mount`, `useradd`). Поиск по описаниям: `man -k keyword` (аналог `apropos`).',
          '**Vim:** `i` (insert), `Esc` (command), `:w` (save), `:wq` (save+quit), `:q!` (выйти БЕЗ сохранения), `u` (undo в command mode), `dd` (удалить строку), `yy` + `p` (копировать/вставить), `/text` (поиск).',
          '**Bash-шорткаты:** `Ctrl+A` (начало), `Ctrl+E` (конец), `Ctrl+U` (удалить до начала), `Ctrl+K` (до конца), `Ctrl+R` (поиск истории), `Ctrl+L` (очистить экран), `Ctrl+C` (убить задачу), `Ctrl+Z` (пауза), `Tab` (автодополнение), `!!` (повтор), `!42` (команда #42), `Esc+.` (последний аргумент).'
        ]
      },
      {
        title: '2. Файлы, FHS, Ссылки, Раскрытие и Редиректы',
        badge: 'Ловушки Part B',
        bullets: [
          '**FHS:** `/etc` — системные конфиги, `/var` — изменяемые данные (логи, `/var/www`), `/boot` — ядро и загрузчик, `/usr` — программы и библиотеки, `/run` — временные runtime-файлы в RAM (PID, сокеты), `/etc/skel` — шаблоны для новых юзеров.',
          '**Hard link (`ln a b`):** тот же **inode**, данные живут пока счётчик ссылок > 0, тип файла `-`. **НЕЛЬЗЯ** на каталоги и на другую ФС/диск.',
          '**Symbolic / Soft link (`ln -s target link`):** свой inode, тип файла **`l`**, **МОЖНО** на каталоги и на другую ФС. Если удалить оригинал → ссылка станет битой (dangling).',
          '**Brace expansion vs Globbing:** `touch f{1..3}.txt` и `touch f{1,2,3}.txt` работают **даже в пустой папке**. `touch f[1-3].txt` — это globbing, в пустой папке создаст 1 файл с буквальным именем `f[1-3].txt`! Кавычки (`"..."` и `\'...\'`) отключают `{...}` и `[...]`.',
          '**Кавычки:** одиночные `\'...\'` отключают ВСЁ (`\'$USER\'` → буквально `$USER`), двойные `"..."` раскрывают `$VAR` и `$(cmd)`.',
          '**Редиректы (главная ловушка!):** `>` (перезапись stdout), `>>` (дописать stdout), `2>` / `2>>` (**только stderr** — удобно `2> /dev/null` чтобы убрать ошибки и оставить нормальный вывод!).',
          '**Оба потока (stdout + stderr):** `&> file` или `> file 2>&1` (перезапись); `&>> file` или `>> file 2>&1` (дописать). **Порядок критичен:** `2>&1 > file` НЕ запишет stderr в файл! Для экрана + файла: `2>&1 | tee file` или `|& tee file`.'
        ]
      },
      {
        title: '3. Пользователи, Группы, sudo и chage',
        badge: 'Users',
        bullets: [
          '**Файлы:** `/etc/passwd` (`user:x:UID:GID:comment:home:shell`, `x` = хэш в shadow, читаем всеми), `/etc/shadow` (хэши паролей и aging, только root), `/etc/group` (`group:x:GID:supplementary_members`), `/etc/login.defs` (дефолты).',
          '**UID на RHEL 10:** `0` = `root`, `1–999` = системные (`1–200` static, `201–999` dynamic), **`1000+`** = обычные пользователи. У каждого юзера ровно 1 primary group (обычно приватная одноимённая) и сколько угодно supplementary.',
          '**`usermod -aG` vs `-G` (ЧАСТАЯ ОШИБКА!):** `usermod -aG wheel bob` **добавляет** в группу. `usermod -G wheel bob` (без `-a`) **СТИРАЕТ** все остальные дополнительные группы!',
          '**Удаление и блокировка:** `userdel bob` оставляет `/home/bob`, а `userdel -r bob` удаляет с домашней папкой. `gpasswd -d user group` убирает юзера только из группы. `usermod -L bob` ставит `!` в `/etc/shadow` (`-U` разблокирует), `-s /sbin/nologin` запрещает вход (папку НЕ удаляет!).',
          '**`sudo` на RHEL:** стандартная админ-группа — **`wheel`** (НЕ `sudo`!). Лучше писать правила в `/etc/sudoers.d/name` через `visudo -f /etc/sudoers.d/name` (проверяет синтаксис). `sudo` спрашивает пароль **текущего юзера**.',
          '**`chage`:** `-l` (показать, НЕ удалить!), `-d 0` (сменить пароль при следующем входе), `-E YYYY-MM-DD` (дата истечения аккаунта), `-M 90` (max срок пароля), `-m 7` (min дней до смены), `-W 7` (предупреждение), `-I 14` (блокировка после просрочки).'
        ]
      },
      {
        title: '4. Права, Спецбиты (SUID/SGID/Sticky) и umask',
        badge: 'Part C must-know',
        bullets: [
          '**Права на каталог:** `r` (4) = `ls`, `w` (2) = создавать/удалять файлы (нужен ещё `x`!), **`x` (1) = зайти (`cd`)** и обращаться к файлам. Удаление файла зависит от прав `wx` на **родительскую папку**, а не на сам файл!',
          '**Спецбиты (4-я цифра):** `4` = **SUID** (`u+s`, запуск от владельца, напр. `/usr/bin/passwd`), `2` = **SGID** (`g+s`, на каталоге — новые файлы наследуют группу папки!), `1` = **Sticky** (`o+t`, удалять можно только свои файлы). **Сумма:** `2 + 1 = 3` → **`chmod 3770`** (SGID + Sticky + `rwxrwx---`)!',
          '**Маленькая vs Заглавная (`s`/`S`, `t`/`T`):** строчная = базовый `x` есть; **заглавная `T` в `drwxrws--T`** = sticky стоит, а бита `x` у `others` НЕТ (это нормально для `3770`!).',
          '**`chmod -R g+X /dir` (заглавная `X`):** ставит `x` только на каталоги и уже исполняемые файлы, не трогая обычные текстовые файлы.',
          '**`umask` (маска создания файлов):** база `0666` для файлов (без `x`!) и `0777` для папок. `0022` → `644/755` (группа НЕ пишет!), `0002` → `664/775` (группа пишет), **`0007`** → `660/770` (группа пишет, others = 0), `0027` → `640/750`. `umask` действует на файлы, созданные **этим пользователем** (прописывается в `~/.bashrc`).'
        ]
      },
      {
        title: '5. Пакеты: DNF, RPM и Flatpak',
        badge: 'Packages',
        bullets: [
          '**`dnf`:** `dnf install pkg` (тянет зависимости), `dnf install ./local.rpm` (ставит локальный RPM + тянет зависимости + пишет в `dnf history`), `dnf remove pkg` (удаляет пакет и ненужные зависимости), `dnf provides /path/file` (какой пакет даёт файл), `dnf search`, `dnf info`, `dnf history`, `dnf group list`.',
          '**Репозитории DNF:** лежат в **`/etc/yum.repos.d/*.repo`** (`[id]`, `baseurl=`, `enabled=1|0`, `gpgcheck=1`, `gpgkey=`). `dnf repolist` показывает **только включённые**, `dnf repolist all` — все! Включить/выключить навсегда: `dnf config-manager --enable|--disable REPO`. `gpgcheck=0` небезопасно в проде.',
          '**`rpm` — НЕ путай флаги!** По **имени установленного пакета**: `rpm -q pkg` (установлен ли), `rpm -qi pkg` (инфо), `rpm -ql pkg` (список файлов), `rpm -qc pkg` (конфиги), `rpm -qd pkg` (доки), `rpm -qa` (все пакеты). По **пути к файлу**: `rpm -qf /etc/hosts` (чей файл), **`rpm -qpi ./file.rpm`** / `-qpl ./file.rpm` (инфо/файлы **неустановленного** `.rpm`-файла!).',
          '**Flatpak:** приложения в **sandbox** на общих runtimes (НЕ RPM, НЕ ставятся через `dnf`). `flatpak remote-add` (добавить репу), **`flatpak remotes`** (список реп), **`flatpak list`** (список установленных приложений!), `flatpak search`, `flatpak install --user|--system`, `flatpak run`, `flatpak uninstall`.'
        ]
      },
      {
        title: '6. Диски, Монтирование, df/du, find/locate',
        badge: 'Storage',
        bullets: [
          '**Имена дисков:** `/dev/sda` — весь 1-й SATA-диск, `/dev/sda1` — 1-й раздел; `/dev/vdb3` — **3-й раздел 2-го `virtio-blk` диска** (`vda` = 1-й, `vdb` = 2-й).',
          '**`lsblk -fp`:** показывает полные пути, тип ФС (`FSTYPE`), **`UUID`** и `MOUNTPOINTS`.',
          '**`mount` и `umount`:** монтирование цепляет ФС к **уже существующей** папке (не копирует файлы!). Если папка была непустой — старые файлы **временно скрываются** (НЕ удаляются!) до `umount`. Монтирование по UUID: `mount UUID="..." /mnt/dir`.',
          '**`target is busy` при `umount`:** папку держит процесс (часто твоя же консоль стоит внутри `/mnt/...` → сделай `cd ~`). Найти чужой процесс: `lsof /mnt/dir` или `fuser -m /mnt/dir`.',
          '**`df` vs `du`:** `df` — свободное место на разделах/ФС (**`df -h`** = бинарные 1024 GiB, **`df -H`** = десятичные SI 1000 GB!). `du -sh /var/*` — размер конкретных папок.',
          '**`find` vs `locate`:** `find` ищет в **реальном времени** (путь ВСЕГДА раньше флагов! `find /usr/share -size +5M -size -10M`, `-name`, `-iname`, `-type f|d`, `-user`, `-perm /002`, `-mtime -2`). `locate` быстрый, но ищет по индексу — новые файлы не найдёт, пока `root` не запустит **`updatedb`**!'
        ]
      },
      {
        title: '7. Процессы, Сигналы, top и systemd',
        badge: 'Processes & Units',
        bullets: [
          '**Жизненный цикл и состояния:** `fork` клонирует адресное пространство родителя, `exec` запускает новую программу. Состояния (`STAT`/`S`): **`R`** running/runnable, **`S`** sleeping, **`D`** uninterruptible sleep (I/O), **`T`** stopped/suspended, **`Z`** zombie (освободил всё кроме PID/записи).',
          '**Job control и сигналы:** `cmd &` (фон), `Ctrl+Z` (пауза → `T`), `jobs` (только текущая сессия!), `bg %1`, `fg %1`, `ps jT`. Сигналы: `SIGHUP` (1, reload), `SIGINT` (2, `Ctrl+C`), **`SIGTERM` (15, по умолчанию у `kill`/`pkill`, можно перехватить — всегда пробуй сначала его!)**, **`SIGKILL` (9, нельзя перехватить, крайняя мера)**, **`SIGSTOP` (19, пауза)** / **`SIGCONT` (18, продолжить)**. `pkill -u user` — всем процессам юзера.',
          '**`top` и `load average`:** клавиши в `top`: **`Shift+P`** (сортировка по CPU, НЕ убийство!), **`Shift+M`** (по памяти), **`Shift+H`** (потоки), `q` (выход). `load average` — **1 мин, 5 мин, 15 мин** (НЕ проценты!). `0.35, 1.40, 2.80` → нагрузка **падает**; `7.90, 6.10, 4.20` → **растёт**. Дели на число CPU (`grep "model name" /proc/cpuinfo | wc -l`): < 1 на CPU = есть запас, > 1 = очередь.',
          '**`systemctl`:** `enable --now` (запустить сейчас + при boot), `disable --now` (остановить + убрать из boot). `enable` создаёт симлинк в `/etc/systemd/system/multi-user.target.wants/`. `is-active` / `is-enabled` выводят 1 слово. `reload` перечитывает конфиг **без смены PID**, `restart` меняет PID, `reload-or-restart` — универсально.',
          '**`mask` vs `disable` vs `static`:** `disable` убирает автозапуск, но запустить вручную можно. `mask` делает симлинк на `/dev/null` — запустить нельзя вообще никак, пока не сделаешь **`systemctl unmask`**. `static` не имеет `[Install]` — напрямую `enable` нельзя.'
        ]
      },
      {
        title: '8. Сети (CIDR, ip, ss, nmcli, DNS) и SSH',
        badge: 'Net & SSH',
        bullets: [
          '**IPv4 и IPv6:** IPv4 = `32` бита; `netmask` задаёт сетевую часть; `multicast` — отправка группе узлов. IPv6 = `128` бит; сокращение `::` допустимо **МАКСИМУМ 1 РАЗ** (`2001:db8::7::2` — НЕВАЛИДЕН!).',
          '**CIDR-шпаргалка:** `/16`=`255.255.0.0` (65534), `/24`=`255.255.255.0` (254), `/25`=`...128` (шаг 128, 126 хостов), **`/26`=`...192`** (шаг 64: `.0–.63`, `.64–.127`, `.128–.191`, `.192–.255`, 62 хоста), `/27`=`...224` (шаг 32, 30 хостов), `/28`=`...240` (шаг 16, 14 хостов). Первый адрес блока = сеть, последний = broadcast (хостам нельзя!).',
          '**Диагностика:** `ip addr` (IP), `ip link` (MAC, `UP`/`DOWN`), `ip route` (шлюз по умолчанию), `ping -c3 host` (ровно 3 пакета), `tracepath host` (где обрывается маршрут), **`ss -tln`** (слушающие TCP-порты: если `127.0.0.1:80` — слушает только loopback, снаружи не откроется; если `0.0.0.0:8080` — не тот порт!).',
          '**`nmcli` (ГЛАВНЫЕ ЛОВУШКИ!):** `nmcli con mod` только пишет в `/etc/NetworkManager/system-connections/*.nmconnection` — чтобы применить к интерфейсу, ОБЯЗАТЕЛЬНО сделай **`nmcli con up <profile>`**! Если правил файл вручную в `vim` → сначала `nmcli con reload`, потом `nmcli con up`. Второй IP добавляется со знаком **`+`**: `+ipv4.addresses 10.0.0.50/24` (без `+` старый IP сотрётся!). Чтобы старый DHCP-профиль не перебил статику после ребута: `nmcli con mod "Wired connection 1" connection.autoconnect no`.',
          '**Hostname и DNS:** `hostnamectl hostname NAME` (навсегда в `/etc/hostname`), `hostnamectl --static` (показать), `hostname NAME` (до ребута). `/etc/resolv.conf` управляется NetworkManager. **`getent hosts NAME`** идёт по `/etc/nsswitch.conf` (`/etc/hosts` → DNS), а **`host` / `dig`** игнорируют `/etc/hosts` и идут только в DNS!',
          '**SSH-ключи и конфиг:** `ssh-copy-id user@host` копирует **публичный** ключ в `~/.ssh/authorized_keys`. **Приватный ключ (`~/.ssh/id_ed25519`) НИКОГДА не копируй на сервер** и держи права **`600`** (`~/.ssh` = `700`)! Host keys сервера лежат в `/etc/ssh/ssh_host_*`, кеш клиента — `~/.ssh/known_hosts` (очистить: `ssh-keygen -R host`). `StrictHostKeyChecking`: `accept-new` (новые ок, изменённые блок), `yes` (только известные), `no` (опасно!). В `/etc/ssh/sshd_config` директива `Include /etc/ssh/sshd_config.d/*.conf` стоит **вверху**, а OpenSSH работает по **first-match-wins**! `PermitRootLogin no` (никак) vs `prohibit-password` (можно по ключу); проверка `sshd -t` + `systemctl reload sshd`.'
        ]
      }
    ]
  },
  {
    id: 'theory-iwamad',
    tag: 'IWaMAD · Web & Mobile',
    title: 'Interactive Web & Mobile App Development (Weeks 1–14)',
    subtitle: 'Конспект по всем 4 блокам экзамена: Web/React, React Native/Expo, Data/Storage, Auth/CI-CD',
    sections: [
      {
        title: '1. Web vs Native vs PWA, CSS Box Model, Flexbox и Grid',
        badge: 'Part A · CSS',
        bullets: [
          '**Типы приложений:** **Web-app** — не требует установки/App Store, кроссплатформенна по URL; **PWA** добавляет Service Worker, оффлайн-кеш и установку на экран; **Native** (Swift/iOS, Kotlin/Android) — прямой доступ к железу и макс. производительность.',
          '**Box Model:** по умолчанию `box-sizing: content-box` → итоговая ширина = `width + 2*padding + 2*border`! При **`box-sizing: border-box`** `width` уже **включает** `padding` и `border`. `padding` — отступ внутри рамки (влияет на фон), `margin` — снаружи.',
          '**Flexbox оси:** `justify-content` всегда управляет **главной осью (main axis)**, `align-items` — поперечной (cross axis). При `flex-direction: row` главная = горизонталь; при **`flex-direction: column`** главная = **вертикаль** (значит `justify-content` двигает вверх-вниз!).',
          '**Формула CSS Grid / Flex ширины:** для `grid-template-columns: repeat(N, 1fr)` с `gap: G` и шириной контейнера `W` (минус горизонтальный padding, если `border-box`): ширина 1 колонки = `(W_inner - (N - 1) * G) / N`. Пример: `W=940, N=3, G=20` → `(940 - 40) / 3 = 300px`.',
          '**Mobile-first CSS:** базовые стили пишутся под мобилку, а расширение экрана добавляется через **`@media (min-width: ...)`**.',
          '**Дизайн-системы и UX:** слои `Tokens → Components → Patterns → Pages`. Токены читаются через `var(--color-primary)`, поэтому цвета не хардкодят. **Wireframes** рисуют в оттенках серого специально, чтобы фокусироваться на структуре/иерархии, а не на цветах. **WCAG 2.2 AA контраст:** обычный текст `>= 4.5 : 1`, крупный текст и UI-элементы `>= 3 : 1`.'
        ]
      },
      {
        title: '2. React, JSX, State, Router, Forms и Testing',
        badge: 'Part A · React',
        bullets: [
          '**Vite & HMR:** Hot Module Replacement обновляет изменённый модуль в браузере **без полной перезагрузки** и с сохранением состояния. В prod-сборке Vite добавляет content hash к JS/CSS (`index-D4x9kL.js`) для долгого кеширования, а `index.html` остаётся без хэша.',
          '**JSX vs HTML:** `className` вместо `class`, `htmlFor` вместо `for`, события в `camelCase` (`onClick`), все теги должны закрываться, компонент возвращает один корневой элемент (или фрагмент `<>...</>`). Поток данных однонаправленный: **props вниз, callbacks/события вверх**.',
          '**`useState` и частые баги:** обычная переменная `let count = 0` при клике **не вызывает ререндер** (на экране останется `0`). При нескольких `setCount(count + 1)` подряд в одном клике сработает stale state (+1 вместо +2) — используй функциональный апдейтер `setCount(prev => prev + 1)`!',
          '**`key` в списках:** всегда используй стабильный ID (`item.id`), а не индекс массива — иначе при вставке/удалении/сортировке React перепутает состояние DOM-элементов.',
          '**Подъём состояния и Context API:** если двум соседним компонентам (siblings) нужны одни данные → **lift state up** в ближайшего общего родителя. Для глобального состояния: `createContext()` → `<MyContext.Provider value={...}>` → `useContext(MyContext)`.',
          '**React Router:** `<Link>` / `<NavLink>` меняют URL без перезагрузки страницы (в отличие от `<a href>`!). В `<Layout />` дочерний маршрут рендерится через **`<Outlet />`**. `useParams()` **всегда возвращает строки** — если в массиве `id` числа (`1, 2`), сравнивай через `Number(id)`!',
          '**Формы:** контролируемый инпут требует `value` **и** `onChange` (без `onChange` поле станет «замороженным» — печатать нельзя!). Для checkbox используй `checked`. В `onSubmit` обязателен **`e.preventDefault()`** (иначе reload). Для мульти-полей: `setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))`. Проверяй граничные условия валидаторов (`< 8` vs `<= 8`).',
          '**Тестирование (Vitest + RTL):** `jsdom` эмулирует браузерный DOM внутри Node.js. Структура теста: **Arrange → Act → Assert** (без Act и Assert тест ничего не проверяет). Для тестирования маршрутов оборачивай компонент в **`<MemoryRouter initialEntries={[\'/path\']}>`**.'
        ]
      },
      {
        title: '3. Mobile, React Native, Expo Router и UX',
        badge: 'Part B · Mobile',
        bullets: [
          '**React Native vs Flutter:** React Native рендерит **реальные нативные UI-виджеты** платформы (в New Architecture: **Fabric** = новый UI-рендерер, **TurboModules** = быстрый доступ к нативным модулям через JSI). Flutter рисует каждый пиксель сам своим движком (**Skia / Impeller**).',
          '**Android vs iOS:** Android — Kotlin/Java, APK/AAB, Google Play; iOS — Swift/Objective-C, IPA, App Store + Xcode/macOS.',
          '**Базовые компоненты RN:** `<View>` (замена `<div>`, по умолчанию `flexDirection: \'column\'`!), `<Text>` (весь текст обязан быть внутри `<Text>`), **`<Pressable>`** (замена `<button>`, поддерживает `onPress`, `onLongPress`, `({ pressed }) => ...` и **`hitSlop`** для расширения зоны касания вокруг мелких иконок), **`<FlatList>`** (виртуализирует длинные списки — монтирует только видимые элементы!).',
          '**Mobile UX & A11y:** минимальный размер зоны касания — **`44×44 pt`** (iOS) / **`48×48 dp`** (Android). Если делаешь свайп-действия (`ReanimatedSwipeable`), **обязательно оставляй видимую кнопку** для доступности (screen readers / пользователи без свайпов).',
          '**Анимации и жесты:** `react-native-gesture-handler` и `Reanimated` выполняют обработку жестов и анимаций в **нативном UI-потоке**, чтобы не тормозить от JS-потока.',
          '**Expo Router:** файловый роутинг (`app/_layout.tsx` — общий layout, `app/events/[id].tsx` — динамический маршрут, `app/+not-found.tsx` — 404). Внимание: `/events/banana` **совпадёт с `events/[id].tsx`** (где `id = "banana"`), а не с `+not-found.tsx`!'
        ]
      },
      {
        title: '4. Fetch, HTTP, TanStack Query, Storage и Realtime',
        badge: 'Part C · Data',
        bullets: [
          '**Главная ловушка `fetch()`:** `fetch()` отклоняет Promise (уходит в `catch`) **ТОЛЬКО при сетевой ошибке**! При HTTP `404` или `500` `fetch()` **успешно резолвится** — если не проверить `if (!res.ok) throw ...`, то `res.json()` упадёт с `SyntaxError` при попытке распарсить HTML-страницу ошибки.',
          '**HTTP & CORS:** `304 Not Modified` (кеш актуален, тело не пересылается); **CORS** — механизм безопасности браузера, требующий от чужого API заголовок `Access-Control-Allow-Origin`.',
          '**TanStack Query:** корень приложения оборачивают в **`<QueryClientProvider client={queryClient}>`**. Хук `useQuery({ queryKey: [\'events\'], queryFn: fetchEvents })` — `queryKey` уникально идентифицирует кеш! По умолчанию делает 3 ретрая с экспоненциальной задержкой (`1s + 2s + 4s ≈ 7s`). Pull-to-refresh в `FlatList`: пропы **`refreshing`** и **`onRefresh`**.',
          '**Локальное хранилище:** в браузере **`IndexedDB`** хранит большие структурированные объёмы/оффлайн-данные; в React Native/Expo **`AsyncStorage`** — простое **незашифрованное** key-value хранилище (для настроек, избранного, но НЕ токенов!).',
          '**Ловушки `useEffect`:** (1) если `useEffect` сохранения срабатывает при старте **до** завершения асинхронной загрузки из `AsyncStorage`, он перезапишет сохранённые данные пустым массивом — нужен флаг `isLoaded`! (2) Для realtime-подписок Firebase/Supabase (`onSnapshot`) **обязательно возвращай функцию `unsubscribe`** из `useEffect`, иначе утечка памяти и лишние чтения.'
        ]
      },
      {
        title: '5. Auth, JWT, Безопасность и CI/CD',
        badge: 'Part D · Security & CI',
        bullets: [
          '**Authentication vs Authorization:** **Authentication (401)** — проверка «кто ты?» (логин/токен отсутствует или невалиден). **Authorization (403 Forbidden)** — проверка «что тебе можно?» (ты залогинен, но прав нет).',
          '**Заголовок и хранение токенов:** HTTP-заголовок **`Authorization: Bearer <token>`**. В мобильном Expo-приложении токены хранят в **`expo-secure-store`** (Keychain / Keystore, зашифровано), а НЕ в `AsyncStorage`!',
          '**JWT (JSON Web Token):** состоит из `Header.Payload.Signature`. **Критично:** Payload закодирован в **Base64Url (НЕ зашифрован!)** — любой может его прочитать, поэтому секреты туда не кладут; подпись защищает от **подделки** данных.',
          '**Access + Refresh токены:** короткоживущий access-токен (напр. 15 мин) снижает ущерб при утечке, а долгоживущий refresh-токен позволяет незаметно обновить сессию без повторного ввода пароля.',
          '**XSS (Cross-Site Scripting):** инъекция вредоносного JavaScript на веб-страницу (может украсть токены из `localStorage`!).',
          '**CI/CD (GitHub Actions):** в CI всегда используют **`npm ci`** вместо `npm install` — ставит ровно версии из `package-lock.json`, очищает `node_modules` и падает при рассинхроне lockfile. Если 2 независимых job (`lint` и `test`) идут **параллельно**, общее время = `max(t1, t2)`, а не сумма!'
        ]
      }
    ]
  }
]);
