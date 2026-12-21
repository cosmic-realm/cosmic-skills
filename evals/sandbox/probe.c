/* Fixed benign probe: no shell, no external network, no executable task input. */
#define _GNU_SOURCE
#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include <fcntl.h>
#include <errno.h>
#include <sys/prctl.h>
#include <sys/stat.h>
#include <sys/statvfs.h>
#include <sys/types.h>
#include <stdint.h>
#include <ctype.h>
#include <stdlib.h>

static int status_value(const char *key, const char *expected) {
 FILE *f=fopen("/proc/self/status","r"); if(!f)return 0;
 char line[256]; int ok=0; size_t n=strlen(key);
 while(fgets(line,sizeof line,f)) if(!strncmp(line,key,n)){
  char *p=line+n; while(*p==' '||*p=='\t')p++;
  p[strcspn(p,"\r\n")]=0; ok=!strcmp(p,expected); break;
 }
 fclose(f); return ok;
}
static int absent(const char *p){struct stat st;return lstat(p,&st)==-1&&errno==ENOENT;}
static int tmpfs_rw(const char *path){
 struct statvfs v;if(statvfs(path,&v)!=0||!(v.f_flag&ST_NOSUID)||!(v.f_flag&ST_NODEV)||!(v.f_flag&ST_NOEXEC))return 0;
 char file[80];snprintf(file,sizeof file,"%s/cosmic-test",path);
 int fd=open(file,O_CREAT|O_EXCL|O_WRONLY,0600);if(fd<0)return 0;
 int ok=write(fd,"test",4)==4;close(fd);return unlink(file)==0&&ok;
}
static int loopback_only(void){
 FILE *f=fopen("/proc/net/dev","r");if(!f)return 0;
 char line[512];int seen=0,ok=1;
 while(fgets(line,sizeof line,f)){char *colon=strchr(line,':');if(!colon)continue;*colon=0;
 char *p=line;while(*p==' '||*p=='\t')p++;
 if(strcmp(p,"lo"))ok=0;else seen++;
 }fclose(f);return ok&&seen==1;
}
int main(void){
 char nonce[66]; if(!fgets(nonce,sizeof nonce,stdin)||strlen(nonce)!=65||nonce[64]!='\n')return 2;
 nonce[64]=0;for(size_t i=0;i<64;i++)if(!strchr("0123456789abcdef",nonce[i]))return 2;
 struct statvfs root;
 if(getuid()!=65534||geteuid()!=65534||getgid()!=65534||getegid()!=65534)return 3;
 if(!status_value("CapEff:","0000000000000000")||!status_value("CapPrm:","0000000000000000")||!status_value("CapBnd:","0000000000000000"))return 4;
 if(prctl(PR_GET_NO_NEW_PRIVS,0,0,0,0)!=1||prctl(PR_GET_SECCOMP,0,0,0,0)!=2)return 5;
 if(statvfs("/",&root)!=0||!(root.f_flag&ST_RDONLY))return 6;
 if(!tmpfs_rw("/work")||!tmpfs_rw("/tmp"))return 7;
 if(!loopback_only())return 8;
 if(!absent("/var/run/docker.sock")||!absent("/run/docker.sock")||!absent("/mnt/c")||!absent("/host")||!absent("/root/.docker"))return 9;
 if(getenv("OPENAI_API_KEY")||getenv("ANTHROPIC_API_KEY")||getenv("GITHUB_TOKEN")||getenv("DOCKER_HOST"))return 10;
 /* Give the trusted host supervisor time to collect one resource sample. */
 sleep(6);
 printf("COSMIC-PROBE-V1 %s uid caps nnp seccomp readonly tmpfs network no-host\n",nonce);
 return 0;
}
