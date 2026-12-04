@echo off
rem Serve the blog locally, drafts included, at http://127.0.0.1:4000
rem Extra arguments are passed to Jekyll, e.g. serve.bat --port 4001
cd /d "%~dp0"
call bundle exec jekyll serve --drafts --livereload %*
if errorlevel 1 pause
