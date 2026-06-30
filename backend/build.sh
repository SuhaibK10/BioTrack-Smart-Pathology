#!/usr/bin/env bash
set -e
sudo apt-get install -y tesseract-ocr poppler-utils libgl1-mesa-glx
pip install -r requirements.txt
