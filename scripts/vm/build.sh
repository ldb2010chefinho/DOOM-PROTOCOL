#!/bin/sh
# Compila a máquina do site: Linux + BusyBox, ambos a partir do código-fonte.
# Precisa de: gcc (com -m32), make, flex, bison, bc, cpio, xz, libelf-dev e gcc-multilib.
# Uso: scripts/vm/build.sh <pasta do linux-6.6.60> <pasta do busybox-1_36_1>
set -e
LINUX=$(cd "$1" && pwd); BUSYBOX=$(cd "$2" && pwd)
AQUI=$(cd "$(dirname "$0")" && pwd); SAIDA=$AQUI/../../public/vm

make -C "$LINUX" -s ARCH=i386 KCONFIG_ALLCONFIG="$AQUI/kernel.config" allnoconfig
make -C "$LINUX" -s -j"$(nproc)" ARCH=i386 bzImage

make -C "$BUSYBOX" -s defconfig >/dev/null
sed -i 's/.*CONFIG_STATIC[ =].*/CONFIG_STATIC=y/; s/^CONFIG_TC=y/CONFIG_TC=n/; s/^CONFIG_EXTRA_CFLAGS=.*/CONFIG_EXTRA_CFLAGS="-m32 -march=i686"/; s/^CONFIG_EXTRA_LDFLAGS=.*/CONFIG_EXTRA_LDFLAGS="-m32"/' "$BUSYBOX/.config"
make -C "$BUSYBOX" -s -j"$(nproc)"

RAIZ=$(mktemp -d)
chmod 755 "$RAIZ"  # sem isso o usuário aluno não consegue executar nada
mkdir -p "$RAIZ/bin" "$RAIZ/sbin" "$RAIZ/usr/bin" "$RAIZ/usr/sbin" "$RAIZ/etc" "$RAIZ/proc" "$RAIZ/sys" "$RAIZ/dev" "$RAIZ/root" "$RAIZ/home/aluno"
cp "$BUSYBOX/busybox" "$RAIZ/bin/"; ln -s busybox "$RAIZ/bin/sh"
cp "$AQUI/init" "$RAIZ/init"; chmod 755 "$RAIZ/init" "$RAIZ/bin/busybox"
printf 'root:x:0:0:root:/root:/bin/sh\naluno:x:1000:1000:Aluno:/home/aluno:/bin/sh\n' > "$RAIZ/etc/passwd"
printf 'root:x:0:\naluno:x:1000:\n' > "$RAIZ/etc/group"
printf 'PS1="aluno@latveria:\\w\\$ "\nexport PS1\nalias netstat="netstat 2>/dev/null"\n' > "$RAIZ/etc/profile"
printf '\n  Máquina de treino de Latvéria\n  Linux de verdade, só seu.\n  Nada sai do seu navegador.\n  Comece por:  ls -a\n\n' > "$RAIZ/etc/motd"

mkdir -p "$SAIDA"
(cd "$RAIZ" && find . | cpio -o -H newc -R 0:0 --quiet | xz -9 --check=crc32) > "$SAIDA/initrd.xz"
cp "$LINUX/arch/x86/boot/bzImage" "$SAIDA/bzImage"
rm -rf "$RAIZ"
ls -la "$SAIDA"
