/* 自動生成: build.js（app.jsx -> app.js）。手で編集せず app.jsx を直して再ビルド。 */
const { useState, useEffect, useMemo, useRef, useCallback } = React;
const QUESTIONS = [{
  "id": 1,
  "source": "模試102",
  "type": "single",
  "question": "次のコマンドのうち、コマンド date の出力をシェル変数 mydate に格納するものはどれですか?",
  "choices": [{
    "label": "A",
    "text": "mydate=\"date\""
  }, {
    "label": "B",
    "text": "mydate=\"exec date\""
  }, {
    "label": "C",
    "text": "mydate=\"$((date))\""
  }, {
    "label": "D",
    "text": "mydate=\"$(date)\""
  }, {
    "label": "E",
    "text": "mydate=\"${date}\""
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、コマンド"],
  "answerHints": ["mydate=\"$(date"],
  "answerTexts": ["mydate=\"$(date)\""],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 2,
  "source": "模試102",
  "type": "multi",
  "question": "次のテストの比較演算子のうち、ファイルシステム内の要素に作用するものはどれですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "-z"
  }, {
    "label": "B",
    "text": "-eq"
  }, {
    "label": "C",
    "text": "-d"
  }, {
    "label": "D",
    "text": "-f"
  }, {
    "label": "E",
    "text": "-lt"
  }],
  "answer": ["C", "D"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のテスト"],
  "answerHints": ["-d", "-f"],
  "answerTexts": ["-d", "-f"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 3,
  "source": "模試102",
  "type": "single",
  "question": "コマンド seq 10 はどのような出力を生成しますか?",
  "choices": [{
    "label": "A",
    "text": "コマンドが停止されるまで、10 ずつ増加する数字の連続ストリーム。"
  }, {
    "label": "B",
    "text": "2番目のパラメータが欠落しているため、出力は作成されません。"
  }, {
    "label": "C",
    "text": "0 から 9 までの数字を1行に1つずつ入力します。"
  }, {
    "label": "D",
    "text": "標準出力に数字 10 を出力します。"
  }, {
    "label": "E",
    "text": "1行につき1つ、1 から 10 までの数字が1つずつ表示されます。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["コマンド seq 10"],
  "answerHints": ["1"],
  "answerTexts": ["1行につき1つ、1 から 10 までの数字が1つずつ表示されます。"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 4,
  "source": "模試102",
  "type": "multi",
  "question": "スクリプトの最初の行にある #! で始まるステートメントに関して正しいのは何ですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "! が削除されるまでスクリプトが実行されないようにします。"
  }, {
    "label": "B",
    "text": "スクリプトのインタープリターのインストールをトリガーします。"
  }, {
    "label": "C",
    "text": "スクリプトを実行するために使用されるインタープリターのパスと引数を指定します。"
  }, {
    "label": "D",
    "text": "スクリプトの文字エンコーディングを定義します。"
  }, {
    "label": "E",
    "text": "スクリプトインタープリタによって無視されるコメントです。"
  }],
  "answer": ["C", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["スクリプト"],
  "answerHints": ["スクリプトを", "スクリプトインタープリタ"],
  "answerTexts": ["スクリプトを実行するために使用されるインタープリターのパスと引数を指定します。", "スクリプトインタープリタによって無視されるコメントです。"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 5,
  "source": "模試102",
  "type": "single",
  "question": "echo $$ コマンドによって提供される情報は何ですか?",
  "choices": [{
    "label": "A",
    "text": "現在のシェルのプロセス ID。"
  }, {
    "label": "B",
    "text": "次のコマンドのプロセス ID。"
  }, {
    "label": "C",
    "text": "最後に実行されたコマンドのプロセス ID。"
  }, {
    "label": "D",
    "text": "バックグラウンドに置かれた最後のコマンドのプロセス ID。"
  }, {
    "label": "E",
    "text": "echo コマンドのプロセス ID。"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["echo $$"],
  "answerHints": ["現在の"],
  "answerTexts": ["現在のシェルのプロセス ID。"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 6,
  "source": "模試102",
  "type": "single",
  "question": "次のファイルのうち、Bash ログインシェルによって直接読み取られないのはどれですか?",
  "choices": [{
    "label": "A",
    "text": "~/.bashrc"
  }, {
    "label": "B",
    "text": "~/.bash_profile"
  }, {
    "label": "C",
    "text": "~/.bash_login"
  }, {
    "label": "D",
    "text": "~/.profile"
  }, {
    "label": "E",
    "text": "/etc/profile"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のファイルのうち、Bash"],
  "answerHints": ["~/.bashrc"],
  "answerTexts": ["~/.bashrc"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 7,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\n現在の Bash シェルで定義されているエイリアスを一覧表示するコマンドは何ですか?(パスやパラメータを指定せずにコマンドのみを指定します。)",
  "choices": [],
  "answer": ["alias"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\n現在の"],
  "answerHints": ["alias"],
  "answerTexts": ["alias"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 8,
  "source": "模試102",
  "type": "single",
  "question": "ユーザーのホームディレクトリにあるファイル .profile について正しいのは何ですか?",
  "choices": [{
    "label": "A",
    "text": "実行可能である必要があります。"
  }, {
    "label": "B",
    "text": "ログインシェルのバイナリを呼び出す必要があります。"
  }, {
    "label": "C",
    "text": "有効なシェルスクリプト構文を使用する必要があります。"
  }, {
    "label": "D",
    "text": "それはシェバンで始まらなければなりません。"
  }, {
    "label": "E",
    "text": "所有者のみが読み取り可能でなければなりません。"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ユーザーのホームディレクトリ"],
  "answerHints": ["有効な"],
  "answerTexts": ["有効なシェルスクリプト構文を使用する必要があります。"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 9,
  "source": "模試102",
  "type": "single",
  "question": "次のコマンドシーケンスによってどのような出力が生成されますか?\necho '1 2 3 4 5 6' | while read a b c; do\necho result $c $b $a;\ndone",
  "choices": [{
    "label": "A",
    "text": "result: 6 5 4"
  }, {
    "label": "B",
    "text": "result: 1 2 3 4 5 6"
  }, {
    "label": "C",
    "text": "result: 3 4 5 6 2 1"
  }, {
    "label": "D",
    "text": "result: 6 5 4 3 2 1"
  }, {
    "label": "E",
    "text": "result: 3 2 1"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドシーケンス"],
  "answerHints": ["result: 3 4"],
  "answerTexts": ["result: 3 4 5 6 2 1"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 10,
  "source": "模試102",
  "type": "single",
  "question": "echo $? コマンドではどのような情報が表示されますか?",
  "choices": [{
    "label": "A",
    "text": "echo コマンドのプロセス ID。"
  }, {
    "label": "B",
    "text": "echo の直前に実行されたコマンドの終了値。"
  }, {
    "label": "C",
    "text": "次のコマンドに使用されるプロセス ID。"
  }, {
    "label": "D",
    "text": "echo コマンドの終了値。"
  }, {
    "label": "E",
    "text": "現在のシェルのプロセス ID。"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["echo $?"],
  "answerHints": ["echo の"],
  "answerTexts": ["echo の直前に実行されたコマンドの終了値。"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 11,
  "source": "模試102",
  "type": "single",
  "question": "どのコマンドが VARIABLE という名前のシェル変数をサブシェルに表示しますか?",
  "choices": [{
    "label": "A",
    "text": "export $VARIABLE"
  }, {
    "label": "B",
    "text": "env VARIABLE"
  }, {
    "label": "C",
    "text": "set $VARIABLE"
  }, {
    "label": "D",
    "text": "set VARIABLE"
  }, {
    "label": "E",
    "text": "export VARIABLE"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["どの"],
  "answerHints": ["export VARIABLE"],
  "answerTexts": ["export VARIABLE"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 12,
  "source": "模試102",
  "type": "single",
  "question": "すべてのユーザーに対してシェル変数をグローバルに設定するには、次のどの構成ファイルを変更する必要がありますか?",
  "choices": [{
    "label": "A",
    "text": "/etc/profile"
  }, {
    "label": "B",
    "text": "/etc/bashrc"
  }, {
    "label": "C",
    "text": "~/.bash_profile"
  }, {
    "label": "D",
    "text": "/etc/.bashrc"
  }, {
    "label": "E",
    "text": "/etc/shellenv"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["すべての"],
  "answerHints": ["/etc/profile"],
  "answerTexts": ["/etc/profile"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 13,
  "source": "模試102",
  "type": "single",
  "question": "コマンド seq 1 5 20 はどのような出力を生成しますか?",
  "choices": [{
    "label": "A",
    "text": "1 5 10 15"
  }, {
    "label": "B",
    "text": "1 6 11 16"
  }, {
    "label": "C",
    "text": "1 2 3 4"
  }, {
    "label": "D",
    "text": "2 3 4 5"
  }, {
    "label": "E",
    "text": "5 10 15 20"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["コマンド seq 1 5"],
  "answerHints": ["1 6"],
  "answerTexts": ["1 6 11 16"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 14,
  "source": "模試102",
  "type": "single",
  "question": "次のコマンドのうち、Bash 内のすべての定義変数と関数を一覧表示するものはどれですか?",
  "choices": [{
    "label": "A",
    "text": "env"
  }, {
    "label": "B",
    "text": "export"
  }, {
    "label": "C",
    "text": "env -a"
  }, {
    "label": "D",
    "text": "set"
  }, {
    "label": "E",
    "text": "echo $ENV"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、Bash"],
  "answerHints": ["set"],
  "answerTexts": ["set"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 15,
  "source": "模試102",
  "type": "single",
  "question": "エイリアス ls が存在する場合、次のコマンドのうちどれがエイリアスの現在のターゲットではなくコマンド ls -l を指すようにエイリアスを更新しますか?",
  "choices": [{
    "label": "A",
    "text": "set ls='ls -l'"
  }, {
    "label": "B",
    "text": "alias ls='ls -l'"
  }, {
    "label": "C",
    "text": "alias --force ls='ls -l'"
  }, {
    "label": "D",
    "text": "alias --update ls ls='ls -l'"
  }, {
    "label": "E",
    "text": "realias ls='ls -l'"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["エイリアス"],
  "answerHints": ["alias ls"],
  "answerTexts": ["alias ls='ls -l'"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 16,
  "source": "模試102",
  "type": "single",
  "question": "次のコマンドのうち、すべての環境変数とシェル変数を表示するものはどれですか?",
  "choices": [{
    "label": "A",
    "text": "getargs"
  }, {
    "label": "B",
    "text": "lsenv"
  }, {
    "label": "C",
    "text": "ls"
  }, {
    "label": "D",
    "text": "env"
  }, {
    "label": "E",
    "text": "lsshell"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、すべての環境変数と"],
  "answerHints": ["env"],
  "answerTexts": ["env"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 17,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの関数定義として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "func function_name { コマンド }"
  }, {
    "label": "B",
    "text": "function_name() { コマンド; }"
  }, {
    "label": "C",
    "text": "define function_name() コマンド end"
  }, {
    "label": "D",
    "text": "def function_name(): コマンド"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの関数定義として正しいも"],
  "answerHints": ["function_name"],
  "answerTexts": ["function_name() { コマンド; }"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 18,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの関数定義として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "define function_name() コマンド end"
  }, {
    "label": "B",
    "text": "function_name() { コマンド; }"
  }, {
    "label": "C",
    "text": "func function_name { コマンド }"
  }, {
    "label": "D",
    "text": "def function_name(): コマンド"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの関数定義として正しいも"],
  "answerHints": ["function_name"],
  "answerTexts": ["function_name() { コマンド; }"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 19,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの1行目に記述するシバン（shebang）として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "##/bin/bash"
  }, {
    "label": "B",
    "text": "#/bin/bash"
  }, {
    "label": "C",
    "text": "!#/bin/bash"
  }, {
    "label": "D",
    "text": "#!/bin/bash"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの1行目に記述するシバン（shebang）として正しいも"],
  "answerHints": ["#!"],
  "answerTexts": ["#!/bin/bash"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 20,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで直前のコマンドの終了ステータスを取得する変数はどれか。",
  "choices": [{
    "label": "A",
    "text": "$#"
  }, {
    "label": "B",
    "text": "$0"
  }, {
    "label": "C",
    "text": "$?"
  }, {
    "label": "D",
    "text": "$!"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで直前の"],
  "answerHints": ["$?"],
  "answerTexts": ["$?"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 21,
  "source": "想定",
  "type": "single",
  "question": "sourceコマンド（または . ）の機能として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "現在のシェル環境でスクリプトを実行する"
  }, {
    "label": "B",
    "text": "スクリプトのパーミッションを変更する"
  }, {
    "label": "C",
    "text": "新しいサブシェルでスクリプトを実行する"
  }, {
    "label": "D",
    "text": "スクリプトをバックグラウンドで実行する"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sourceコマンド（または . ）の機能として誤ってい"],
  "answerHints": ["スクリプトを"],
  "answerTexts": ["スクリプトをバックグラウンドで実行する"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 22,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの関数定義として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "define function_name() コマンド end"
  }, {
    "label": "B",
    "text": "function_name() { コマンド; }"
  }, {
    "label": "C",
    "text": "func function_name { コマンド }"
  }, {
    "label": "D",
    "text": "def function_name(): コマンド"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの関数定義として正しいも"],
  "answerHints": ["function_name"],
  "answerTexts": ["function_name() { コマンド; }"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 23,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトでforループを使って1から5まで表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "for i in 1 2 3 4 5; do echo $i; done"
  }, {
    "label": "B",
    "text": "for (i=1; i<=5; i++) { echo $i; }"
  }, {
    "label": "C",
    "text": "foreach i (1 2 3 4 5) echo $i end"
  }, {
    "label": "D",
    "text": "for i = 1 to 5 do echo $i done"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトでfor"],
  "answerHints": ["for i in"],
  "answerTexts": ["for i in 1 2 3 4 5; do echo $i; done"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 24,
  "source": "想定",
  "type": "single",
  "question": "Bashのif文で文字列が等しいか比較する正しい構文はどれか。",
  "choices": [{
    "label": "A",
    "text": "if $A equals $B then"
  }, {
    "label": "B",
    "text": "if ( $A == $B ) then"
  }, {
    "label": "C",
    "text": "if { $A -eq $B } then"
  }, {
    "label": "D",
    "text": "if [ \"$A\" = \"$B\" ]; then"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashの"],
  "answerHints": ["if ["],
  "answerTexts": ["if [ \"$A\" = \"$B\" ]; then"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 25,
  "source": "想定",
  "type": "single",
  "question": "sourceコマンド（または . ）の機能として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "現在のシェル環境でスクリプトを実行する"
  }, {
    "label": "B",
    "text": "スクリプトのパーミッションを変更する"
  }, {
    "label": "C",
    "text": "新しいサブシェルでスクリプトを実行する"
  }, {
    "label": "D",
    "text": "スクリプトをバックグラウンドで実行する"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sourceコマンド（または . ）の機能として正しいも"],
  "answerHints": ["現在の"],
  "answerTexts": ["現在のシェル環境でスクリプトを実行する"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 26,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで変数VARに値を代入する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "VAR=\"hello\""
  }, {
    "label": "B",
    "text": "set VAR \"hello\""
  }, {
    "label": "C",
    "text": "VAR = \"hello\""
  }, {
    "label": "D",
    "text": "$VAR = \"hello\""
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで変数"],
  "answerHints": ["VAR="],
  "answerTexts": ["VAR=\"hello\""],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 27,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで変数VARに値を代入する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "$VAR = \"hello\""
  }, {
    "label": "B",
    "text": "VAR=\"hello\""
  }, {
    "label": "C",
    "text": "set VAR \"hello\""
  }, {
    "label": "D",
    "text": "VAR = \"hello\""
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで変数"],
  "answerHints": ["VAR="],
  "answerTexts": ["VAR=\"hello\""],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 28,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで直前のコマンドの終了ステータスを取得する変数はどれか。",
  "choices": [{
    "label": "A",
    "text": "$!"
  }, {
    "label": "B",
    "text": "$?"
  }, {
    "label": "C",
    "text": "$#"
  }, {
    "label": "D",
    "text": "$0"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで直前の"],
  "answerHints": ["$?"],
  "answerTexts": ["$?"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 29,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトでforループを使って1から5まで表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "for (i=1; i<=5; i++) { echo $i; }"
  }, {
    "label": "B",
    "text": "for i = 1 to 5 do echo $i done"
  }, {
    "label": "C",
    "text": "foreach i (1 2 3 4 5) echo $i end"
  }, {
    "label": "D",
    "text": "for i in 1 2 3 4 5; do echo $i; done"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトでfor"],
  "answerHints": ["for i in"],
  "answerTexts": ["for i in 1 2 3 4 5; do echo $i; done"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 30,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトでforループを使って1から5まで表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "for i in 1 2 3 4 5; do echo $i; done"
  }, {
    "label": "B",
    "text": "foreach i (1 2 3 4 5) echo $i end"
  }, {
    "label": "C",
    "text": "for i = 1 to 5 do echo $i done"
  }, {
    "label": "D",
    "text": "for (i=1; i<=5; i++) { echo $i; }"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトでfor"],
  "answerHints": ["for i in"],
  "answerTexts": ["for i in 1 2 3 4 5; do echo $i; done"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 31,
  "source": "想定",
  "type": "single",
  "question": "環境変数を子プロセスに引き継ぐために使用するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "export"
  }, {
    "label": "B",
    "text": "set"
  }, {
    "label": "C",
    "text": "declare"
  }, {
    "label": "D",
    "text": "env"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["環境変数を"],
  "answerHints": ["export"],
  "answerTexts": ["export"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 32,
  "source": "想定",
  "type": "single",
  "question": "環境変数を子プロセスに引き継ぐために使用するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "export"
  }, {
    "label": "B",
    "text": "set"
  }, {
    "label": "C",
    "text": "declare"
  }, {
    "label": "D",
    "text": "env"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["環境変数を"],
  "answerHints": ["export"],
  "answerTexts": ["export"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 33,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの関数定義として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "define function_name() コマンド end"
  }, {
    "label": "B",
    "text": "function_name() { コマンド; }"
  }, {
    "label": "C",
    "text": "def function_name(): コマンド"
  }, {
    "label": "D",
    "text": "func function_name { コマンド }"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの関数定義として正しいも"],
  "answerHints": ["function_name"],
  "answerTexts": ["function_name() { コマンド; }"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 34,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで変数VARに値を代入する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "$VAR = \"hello\""
  }, {
    "label": "B",
    "text": "set VAR \"hello\""
  }, {
    "label": "C",
    "text": "VAR = \"hello\""
  }, {
    "label": "D",
    "text": "VAR=\"hello\""
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで変数"],
  "answerHints": ["VAR="],
  "answerTexts": ["VAR=\"hello\""],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 35,
  "source": "想定",
  "type": "single",
  "question": "Bashのif文で文字列が等しいか比較する正しい構文はどれか。",
  "choices": [{
    "label": "A",
    "text": "if ( $A == $B ) then"
  }, {
    "label": "B",
    "text": "if $A equals $B then"
  }, {
    "label": "C",
    "text": "if { $A -eq $B } then"
  }, {
    "label": "D",
    "text": "if [ \"$A\" = \"$B\" ]; then"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashの"],
  "answerHints": ["if ["],
  "answerTexts": ["if [ \"$A\" = \"$B\" ]; then"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 36,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトでforループを使って1から5まで表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "for (i=1; i<=5; i++) { echo $i; }"
  }, {
    "label": "B",
    "text": "for i = 1 to 5 do echo $i done"
  }, {
    "label": "C",
    "text": "for i in 1 2 3 4 5; do echo $i; done"
  }, {
    "label": "D",
    "text": "foreach i (1 2 3 4 5) echo $i end"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトでfor"],
  "answerHints": ["for i in"],
  "answerTexts": ["for i in 1 2 3 4 5; do echo $i; done"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 37,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの1行目に記述するシバン（shebang）として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "#!/bin/bash"
  }, {
    "label": "B",
    "text": "#/bin/bash"
  }, {
    "label": "C",
    "text": "!#/bin/bash"
  }, {
    "label": "D",
    "text": "##/bin/bash"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの1行目に記述するシバン（shebang）として正しいも"],
  "answerHints": ["#!"],
  "answerTexts": ["#!/bin/bash"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 38,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの関数定義として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "function_name() { コマンド; }"
  }, {
    "label": "B",
    "text": "func function_name { コマンド }"
  }, {
    "label": "C",
    "text": "def function_name(): コマンド"
  }, {
    "label": "D",
    "text": "define function_name() コマンド end"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの関数定義として誤ってい"],
  "answerHints": ["define"],
  "answerTexts": ["define function_name() コマンド end"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 39,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで直前のコマンドの終了ステータスを取得する変数はどれか。",
  "choices": [{
    "label": "A",
    "text": "$!"
  }, {
    "label": "B",
    "text": "$0"
  }, {
    "label": "C",
    "text": "$?"
  }, {
    "label": "D",
    "text": "$#"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで直前の"],
  "answerHints": ["$?"],
  "answerTexts": ["$?"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 40,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで変数VARに値を代入する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "$VAR = \"hello\""
  }, {
    "label": "B",
    "text": "VAR = \"hello\""
  }, {
    "label": "C",
    "text": "set VAR \"hello\""
  }, {
    "label": "D",
    "text": "VAR=\"hello\""
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで変数"],
  "answerHints": ["VAR="],
  "answerTexts": ["VAR=\"hello\""],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 41,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの関数定義として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "func function_name { コマンド }"
  }, {
    "label": "B",
    "text": "def function_name(): コマンド"
  }, {
    "label": "C",
    "text": "define function_name() コマンド end"
  }, {
    "label": "D",
    "text": "function_name() { コマンド; }"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの関数定義として正しいも"],
  "answerHints": ["function_name"],
  "answerTexts": ["function_name() { コマンド; }"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 42,
  "source": "想定",
  "type": "single",
  "question": "Bashのif文で文字列が等しいか比較する正しい構文はどれか。",
  "choices": [{
    "label": "A",
    "text": "if ( $A == $B ) then"
  }, {
    "label": "B",
    "text": "if $A equals $B then"
  }, {
    "label": "C",
    "text": "if { $A -eq $B } then"
  }, {
    "label": "D",
    "text": "if [ \"$A\" = \"$B\" ]; then"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashの"],
  "answerHints": ["if ["],
  "answerTexts": ["if [ \"$A\" = \"$B\" ]; then"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 43,
  "source": "想定",
  "type": "single",
  "question": "環境変数を子プロセスに引き継ぐために使用するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "declare"
  }, {
    "label": "B",
    "text": "set"
  }, {
    "label": "C",
    "text": "env"
  }, {
    "label": "D",
    "text": "export"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["環境変数を"],
  "answerHints": ["export"],
  "answerTexts": ["export"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 44,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの1行目に記述するシバン（shebang）として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "#!/bin/bash"
  }, {
    "label": "B",
    "text": "##/bin/bash"
  }, {
    "label": "C",
    "text": "!#/bin/bash"
  }, {
    "label": "D",
    "text": "#/bin/bash"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの1行目に記述するシバン（shebang）として誤ってい"],
  "answerHints": ["#/bin"],
  "answerTexts": ["#/bin/bash"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 45,
  "source": "想定",
  "type": "single",
  "question": "Bashのif文で文字列が等しいか比較する正しい構文はどれか。",
  "choices": [{
    "label": "A",
    "text": "if $A equals $B then"
  }, {
    "label": "B",
    "text": "if { $A -eq $B } then"
  }, {
    "label": "C",
    "text": "if [ \"$A\" = \"$B\" ]; then"
  }, {
    "label": "D",
    "text": "if ( $A == $B ) then"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashの"],
  "answerHints": ["if ["],
  "answerTexts": ["if [ \"$A\" = \"$B\" ]; then"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 46,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの1行目に記述するシバン（shebang）として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "#!/bin/bash"
  }, {
    "label": "B",
    "text": "#/bin/bash"
  }, {
    "label": "C",
    "text": "##/bin/bash"
  }, {
    "label": "D",
    "text": "!#/bin/bash"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの1行目に記述するシバン（shebang）として誤ってい"],
  "answerHints": ["##"],
  "answerTexts": ["##/bin/bash"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 47,
  "source": "想定",
  "type": "single",
  "question": "Bashのif文で文字列が等しいか比較する正しい構文はどれか。",
  "choices": [{
    "label": "A",
    "text": "if ( $A == $B ) then"
  }, {
    "label": "B",
    "text": "if [ \"$A\" = \"$B\" ]; then"
  }, {
    "label": "C",
    "text": "if { $A -eq $B } then"
  }, {
    "label": "D",
    "text": "if $A equals $B then"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashの"],
  "answerHints": ["if ["],
  "answerTexts": ["if [ \"$A\" = \"$B\" ]; then"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 48,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで変数VARに値を代入する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "VAR=\"hello\""
  }, {
    "label": "B",
    "text": "set VAR \"hello\""
  }, {
    "label": "C",
    "text": "$VAR = \"hello\""
  }, {
    "label": "D",
    "text": "VAR = \"hello\""
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで変数"],
  "answerHints": ["VAR="],
  "answerTexts": ["VAR=\"hello\""],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 49,
  "source": "想定",
  "type": "single",
  "question": "sourceコマンド（または . ）の機能として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "スクリプトをバックグラウンドで実行する"
  }, {
    "label": "B",
    "text": "現在のシェル環境でスクリプトを実行する"
  }, {
    "label": "C",
    "text": "新しいサブシェルでスクリプトを実行する"
  }, {
    "label": "D",
    "text": "スクリプトのパーミッションを変更する"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sourceコマンド（または . ）の機能として誤ってい"],
  "answerHints": ["スクリプトの"],
  "answerTexts": ["スクリプトのパーミッションを変更する"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 50,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで直前のコマンドの終了ステータスを取得する変数はどれか。",
  "choices": [{
    "label": "A",
    "text": "$0"
  }, {
    "label": "B",
    "text": "$!"
  }, {
    "label": "C",
    "text": "$#"
  }, {
    "label": "D",
    "text": "$?"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで直前の"],
  "answerHints": ["$?"],
  "answerTexts": ["$?"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 51,
  "source": "想定",
  "type": "single",
  "question": "環境変数を子プロセスに引き継ぐために使用するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "set"
  }, {
    "label": "B",
    "text": "export"
  }, {
    "label": "C",
    "text": "declare"
  }, {
    "label": "D",
    "text": "env"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["環境変数を"],
  "answerHints": ["export"],
  "answerTexts": ["export"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 52,
  "source": "想定",
  "type": "single",
  "question": "環境変数を子プロセスに引き継ぐために使用するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "declare"
  }, {
    "label": "B",
    "text": "export"
  }, {
    "label": "C",
    "text": "env"
  }, {
    "label": "D",
    "text": "set"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["環境変数を"],
  "answerHints": ["export"],
  "answerTexts": ["export"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 53,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで直前のコマンドの終了ステータスを取得する変数はどれか。",
  "choices": [{
    "label": "A",
    "text": "$0"
  }, {
    "label": "B",
    "text": "$?"
  }, {
    "label": "C",
    "text": "$!"
  }, {
    "label": "D",
    "text": "$#"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで直前の"],
  "answerHints": ["$?"],
  "answerTexts": ["$?"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 54,
  "source": "想定",
  "type": "single",
  "question": "Bashのif文で文字列が等しいか比較する正しい構文はどれか。",
  "choices": [{
    "label": "A",
    "text": "if $A equals $B then"
  }, {
    "label": "B",
    "text": "if ( $A == $B ) then"
  }, {
    "label": "C",
    "text": "if [ \"$A\" = \"$B\" ]; then"
  }, {
    "label": "D",
    "text": "if { $A -eq $B } then"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashの"],
  "answerHints": ["if ["],
  "answerTexts": ["if [ \"$A\" = \"$B\" ]; then"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 55,
  "source": "想定",
  "type": "single",
  "question": "sourceコマンド（または . ）の機能として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "現在のシェル環境でスクリプトを実行する"
  }, {
    "label": "B",
    "text": "新しいサブシェルでスクリプトを実行する"
  }, {
    "label": "C",
    "text": "スクリプトのパーミッションを変更する"
  }, {
    "label": "D",
    "text": "スクリプトをバックグラウンドで実行する"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sourceコマンド（または . ）の機能として正しいも"],
  "answerHints": ["現在の"],
  "answerTexts": ["現在のシェル環境でスクリプトを実行する"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 56,
  "source": "想定",
  "type": "single",
  "question": "sourceコマンド（または . ）の機能として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "新しいサブシェルでスクリプトを実行する"
  }, {
    "label": "B",
    "text": "スクリプトのパーミッションを変更する"
  }, {
    "label": "C",
    "text": "スクリプトをバックグラウンドで実行する"
  }, {
    "label": "D",
    "text": "現在のシェル環境でスクリプトを実行する"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sourceコマンド（または . ）の機能として正しいも"],
  "answerHints": ["現在の"],
  "answerTexts": ["現在のシェル環境でスクリプトを実行する"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 57,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトでforループを使って1から5まで表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "for i = 1 to 5 do echo $i done"
  }, {
    "label": "B",
    "text": "for (i=1; i<=5; i++) { echo $i; }"
  }, {
    "label": "C",
    "text": "foreach i (1 2 3 4 5) echo $i end"
  }, {
    "label": "D",
    "text": "for i in 1 2 3 4 5; do echo $i; done"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトでfor"],
  "answerHints": ["for i in"],
  "answerTexts": ["for i in 1 2 3 4 5; do echo $i; done"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 58,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで変数VARに値を代入する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "set VAR \"hello\""
  }, {
    "label": "B",
    "text": "VAR=\"hello\""
  }, {
    "label": "C",
    "text": "$VAR = \"hello\""
  }, {
    "label": "D",
    "text": "VAR = \"hello\""
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで変数"],
  "answerHints": ["VAR="],
  "answerTexts": ["VAR=\"hello\""],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 59,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの1行目に記述するシバン（shebang）として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "##/bin/bash"
  }, {
    "label": "B",
    "text": "#!/bin/bash"
  }, {
    "label": "C",
    "text": "!#/bin/bash"
  }, {
    "label": "D",
    "text": "#/bin/bash"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの1行目に記述するシバン（shebang）として正しいも"],
  "answerHints": ["#!"],
  "answerTexts": ["#!/bin/bash"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 60,
  "source": "想定",
  "type": "single",
  "question": "sourceコマンド（または . ）の機能として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "スクリプトのパーミッションを変更する"
  }, {
    "label": "B",
    "text": "スクリプトをバックグラウンドで実行する"
  }, {
    "label": "C",
    "text": "新しいサブシェルでスクリプトを実行する"
  }, {
    "label": "D",
    "text": "現在のシェル環境でスクリプトを実行する"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sourceコマンド（または . ）の機能として正しいも"],
  "answerHints": ["現在の"],
  "answerTexts": ["現在のシェル環境でスクリプトを実行する"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 61,
  "source": "想定",
  "type": "single",
  "question": "環境変数を子プロセスに引き継ぐために使用するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "set"
  }, {
    "label": "B",
    "text": "env"
  }, {
    "label": "C",
    "text": "declare"
  }, {
    "label": "D",
    "text": "export"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["環境変数を"],
  "answerHints": ["export"],
  "answerTexts": ["export"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 62,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで直前のコマンドの終了ステータスを取得する変数はどれか。",
  "choices": [{
    "label": "A",
    "text": "$?"
  }, {
    "label": "B",
    "text": "$!"
  }, {
    "label": "C",
    "text": "$0"
  }, {
    "label": "D",
    "text": "$#"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで直前の"],
  "answerHints": ["$?"],
  "answerTexts": ["$?"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 63,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの1行目に記述するシバン（shebang）として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "!#/bin/bash"
  }, {
    "label": "B",
    "text": "#!/bin/bash"
  }, {
    "label": "C",
    "text": "#/bin/bash"
  }, {
    "label": "D",
    "text": "##/bin/bash"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの1行目に記述するシバン（shebang）として正しいも"],
  "answerHints": ["#!"],
  "answerTexts": ["#!/bin/bash"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 64,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトで変数VARに値を代入する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "$VAR = \"hello\""
  }, {
    "label": "B",
    "text": "VAR=\"hello\""
  }, {
    "label": "C",
    "text": "set VAR \"hello\""
  }, {
    "label": "D",
    "text": "VAR = \"hello\""
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトで変数"],
  "answerHints": ["VAR="],
  "answerTexts": ["VAR=\"hello\""],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 65,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトの1行目に記述するシバン（shebang）として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "#/bin/bash"
  }, {
    "label": "B",
    "text": "!#/bin/bash"
  }, {
    "label": "C",
    "text": "#!/bin/bash"
  }, {
    "label": "D",
    "text": "##/bin/bash"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトの1行目に記述するシバン（shebang）として正しいも"],
  "answerHints": ["#!"],
  "answerTexts": ["#!/bin/bash"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 66,
  "source": "想定",
  "type": "single",
  "question": "Bashスクリプトでforループを使って1から5まで表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "foreach i (1 2 3 4 5) echo $i end"
  }, {
    "label": "B",
    "text": "for (i=1; i<=5; i++) { echo $i; }"
  }, {
    "label": "C",
    "text": "for i = 1 to 5 do echo $i done"
  }, {
    "label": "D",
    "text": "for i in 1 2 3 4 5; do echo $i; done"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Bashスクリプトでfor"],
  "answerHints": ["for i in"],
  "answerTexts": ["for i in 1 2 3 4 5; do echo $i; done"],
  "chap": "第7章 シェルとシェルスクリプト"
}, {
  "id": 67,
  "source": "模試102",
  "type": "single",
  "question": "X11 設定ファイル xorg.conf はセクションにグループ化されています。セクション SectionName の内容はどのように表現されますか?",
  "choices": [{
    "label": "A",
    "text": "Section SectionName {...} のように中括弧で囲みます。"
  }, {
    "label": "B",
    "text": "<SectionName> と </SectionName> のようなタグの間に配置されます。"
  }, {
    "label": "C",
    "text": "Section \"SectionName\" を含む行と EndSection を含む行の間に配置されます。"
  }, {
    "label": "D",
    "text": "[SectionName] 行の後に配置されます。"
  }, {
    "label": "E",
    "text": "これは、最初のインデントされていないセクション「SectionName」の後に配置され、正確に1つのタブ文字でインデントする必要があります。"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["X11"],
  "answerHints": ["Section \"SectionName"],
  "answerTexts": ["Section \"SectionName\" を含む行と EndSection を含む行の間に配置されます。"],
  "chap": "第8章 ユーザーインターフェースとデスクトップ"
}, {
  "id": 68,
  "source": "模試102",
  "type": "single",
  "question": "スクリーンリーダーの目的は何ですか?",
  "choices": [{
    "label": "A",
    "text": "タッチスクリーンディスプレイ上の仮想キーボードを管理します。"
  }, {
    "label": "B",
    "text": "接続されているモニターのパラメータを読み取り、適切な X11 構成を作成します。"
  }, {
    "label": "C",
    "text": "速読テクニックの使用を支援するために線とマーカーを表示します。"
  }, {
    "label": "D",
    "text": "電子書籍を含むファイルを管理および表示します。"
  }, {
    "label": "E",
    "text": "視覚障害者のニーズに対応するために、表示されたテキストを読み上げます。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["スクリーンリーダー"],
  "answerHints": ["視覚障害者の"],
  "answerTexts": ["視覚障害者のニーズに対応するために、表示されたテキストを読み上げます。"],
  "chap": "第8章 ユーザーインターフェースとデスクトップ"
}, {
  "id": 69,
  "source": "模試102",
  "type": "multi",
  "question": "SPICE によって提供される機能は次のどれですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "ローカル USB デバイスをリモートアプリケーションに接続します。"
  }, {
    "label": "B",
    "text": "リモートホスト上のグラフィカルアプリケーションにアクセスする。"
  }, {
    "label": "C",
    "text": "ローカル X11 サーバーとして Xorg を置き換える。"
  }, {
    "label": "D",
    "text": "リモートマシンからアプリケーションをダウンロードしてローカルにインストールする。"
  }, {
    "label": "E",
    "text": "リモートマシンにバイナリプログラムをアップロードして実行する。"
  }],
  "answer": ["A", "B"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SPICE"],
  "answerHints": ["ローカル USB", "リモートホスト"],
  "answerTexts": ["ローカル USB デバイスをリモートアプリケーションに接続します。", "リモートホスト上のグラフィカルアプリケーションにアクセスする。"],
  "chap": "第8章 ユーザーインターフェースとデスクトップ"
}, {
  "id": 70,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\nSSH で X11 転送を使用する場合、アプリケーションが正しい X11 サーバーに接続できるようにするために、リモートシェルで自動的に設定される環境変数は何ですか?(追加のコマンドや値を指定せずに、環境変数のみを指定します。)",
  "choices": [],
  "answer": ["DISPLAY"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\nSSH で"],
  "answerHints": ["DISPLAY"],
  "answerTexts": ["DISPLAY"],
  "chap": "第8章 ユーザーインターフェースとデスクトップ"
}, {
  "id": 71,
  "source": "模試102",
  "type": "single",
  "question": "複数の X サーバーを実行しているマシンでは、プログラムはどのようにして X11 サーバーの異なるインスタンスを識別するのでしょうか?",
  "choices": [{
    "label": "A",
    "text": "X11 構成ファイルで定義された固定 UUID によって。"
  }, {
    "label": "B",
    "text": "次のような表示名で: :1"
  }, {
    "label": "C",
    "text": "X サーバーを実行するユーザーの名前(例: x11:bob)。"
  }, {
    "label": "D",
    "text": "/dev/X11/xservers/1 のようなデバイス名で。"
  }, {
    "label": "E",
    "text": "fe80::/64 サブネットからの一意の IPv6 アドレスによって。"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["複数の"],
  "answerHints": ["次のよう"],
  "answerTexts": ["次のような表示名で: :1"],
  "chap": "第8章 ユーザーインターフェースとデスクトップ"
}, {
  "id": 72,
  "source": "模試102",
  "type": "single",
  "question": "点字ディスプレイとは何を指しますか?",
  "choices": [{
    "label": "A",
    "text": "デスクトップアプリケーション用の標準化された高コントラストなグラフィカルテーマ。"
  }, {
    "label": "B",
    "text": "KDE や GNOME に似た Linux デスクトップ環境。"
  }, {
    "label": "C",
    "text": "LCD に取って代わられた従来のディスプレイ技術。"
  }, {
    "label": "D",
    "text": "小さな点を使用して文字を物理的に表現したもの。"
  }, {
    "label": "E",
    "text": "XML に似た、データ交換用の標準ファイル形式。"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["点字"],
  "answerHints": ["小さな"],
  "answerTexts": ["小さな点を使用して文字を物理的に表現したもの。"],
  "chap": "第8章 ユーザーインターフェースとデスクトップ"
}, {
  "id": 73,
  "source": "模試102",
  "type": "single",
  "question": "次のプロトコルのうち、仮想マシンのビデオカード出力にアクセスするために設計されているものはどれですか。",
  "choices": [{
    "label": "A",
    "text": "KDE"
  }, {
    "label": "B",
    "text": "X11"
  }, {
    "label": "C",
    "text": "Xfce"
  }, {
    "label": "D",
    "text": "SPICE"
  }, {
    "label": "E",
    "text": "XDMCP"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のプロトコルのうち、仮想"],
  "answerHints": ["SPICE"],
  "answerTexts": ["SPICE"],
  "chap": "第8章 ユーザーインターフェースとデスクトップ"
}, {
  "id": 74,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\nX11 クライアントが接続先の X サーバーを決定するために使用する環境変数はどれですか?(先行するコマンドや値なしで変数名のみを指定します。)",
  "choices": [],
  "answer": ["DISPLAY"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\nX11"],
  "answerHints": ["DISPLAY"],
  "answerTexts": ["DISPLAY"],
  "chap": "第8章 ユーザーインターフェースとデスクトップ"
}, {
  "id": 75,
  "source": "模試102",
  "type": "multi",
  "question": "次のタスクのうち、XDM や KDM などのディスプレイマネージャーによって処理されるのはどれですか(2つ選択してください)。",
  "choices": [{
    "label": "A",
    "text": "新しいモニターやプロジェクターなどの追加デバイスが接続されたときに構成します。"
  }, {
    "label": "B",
    "text": "ユーザーのデスクトップ環境を起動して準備します。"
  }, {
    "label": "C",
    "text": "現在のグラフィックデバイスとモニターの X11 構成ファイルを作成します。"
  }, {
    "label": "D",
    "text": "ユーザーが設定可能な時間非アクティブになったときに画面をロックします。"
  }, {
    "label": "E",
    "text": "ユーザーのログインを処理します。"
  }],
  "answer": ["B", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のタスク"],
  "answerHints": ["ユーザーの", "ユーザーの"],
  "answerTexts": ["ユーザーのデスクトップ環境を起動して準備します。", "ユーザーのログインを処理します。"],
  "chap": "第8章 ユーザーインターフェースとデスクトップ"
}, {
  "id": 76,
  "source": "模試102",
  "type": "single",
  "question": "/etc/ に cron.allow も cron.deny も存在しない場合、次のどれが正しいですか?",
  "choices": [{
    "label": "A",
    "text": "追加の構成なしで、すべてのユーザーがユーザー固有の crontab を作成できます。"
  }, {
    "label": "B",
    "text": "追加の構成がない場合、root のみがユーザー固有の crontab を作成できます。"
  }, {
    "label": "C",
    "text": "cron デーモンは起動を拒否し、システムのログファイルに不足しているファイルを報告します。"
  }, {
    "label": "D",
    "text": "ユーザーがユーザー固有の crontab を作成する場合、システム管理者はそれを明示的に承認する必要があります。"
  }, {
    "label": "E",
    "text": "/etc/crond.conf のデフォルト設定は、ユーザー固有の crontab が一般的に許可されるかどうかを定義します。"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/ に"],
  "answerHints": ["追加の構成がない"],
  "answerTexts": ["追加の構成がない場合、root のみがユーザー固有の crontab を作成できます。"],
  "chap": "第9章 管理タスク"
}, {
  "id": 77,
  "source": "模試102",
  "type": "single",
  "question": "次のユーザーの crontab エントリがあるとします:\n15 14 * * 1-5 /usr/local/bin/example.sh\nスクリプト /usr/local/bin/example.sh はいつ実行されますか?",
  "choices": [{
    "label": "A",
    "text": "現地時間14時15分、1月から5月まで。"
  }, {
    "label": "B",
    "text": "現地時間1日から5日までの15時14分。"
  }, {
    "label": "C",
    "text": "現地時間14時15分、2月から6月まで。"
  }, {
    "label": "D",
    "text": "毎月1日から5日までの現地時間14時15分。"
  }, {
    "label": "E",
    "text": "現地時間14時15分、月曜日から金曜日"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のユーザー"],
  "answerHints": ["現地時間14時15分、月曜日から"],
  "answerTexts": ["現地時間14時15分、月曜日から金曜日"],
  "chap": "第9章 管理タスク"
}, {
  "id": 78,
  "source": "模試102",
  "type": "multi",
  "question": "/etc/group ファイルには、次のどのフィールドが含まれていますか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "グループのホームディレクトリ。"
  }, {
    "label": "B",
    "text": "グループに属するユーザーのリスト。"
  }, {
    "label": "C",
    "text": "グループの名前。"
  }, {
    "label": "D",
    "text": "デフォルトのグループ ACL。"
  }, {
    "label": "E",
    "text": "グループの説明。"
  }],
  "answer": ["B", "C"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/group"],
  "answerHints": ["グループに", "グループの名前"],
  "answerTexts": ["グループに属するユーザーのリスト。", "グループの名前。"],
  "chap": "第9章 管理タスク"
}, {
  "id": 79,
  "source": "模試102",
  "type": "single",
  "question": "ユーザーのパスワードの最終変更のデータが含まれているファイルはどれですか?",
  "choices": [{
    "label": "A",
    "text": "/etc/gshadow"
  }, {
    "label": "B",
    "text": "/etc/passwd"
  }, {
    "label": "C",
    "text": "/etc/pwdlog"
  }, {
    "label": "D",
    "text": "/var/log/shadow"
  }, {
    "label": "E",
    "text": "/etc/shadow"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ユーザーのパスワード"],
  "answerHints": ["/etc/shadow"],
  "answerTexts": ["/etc/shadow"],
  "chap": "第9章 管理タスク"
}, {
  "id": 80,
  "source": "模試102",
  "type": "single",
  "question": "特定のユーザーが at を使用してタスクをスケジュールできないようにするにはどうすればよいですか?",
  "choices": [{
    "label": "A",
    "text": "特定のユーザーを /etc/at.allow ファイルに追加します。"
  }, {
    "label": "B",
    "text": "/etc/atd.conf ファイルの [deny] セクションに特定のユーザーを追加します。"
  }, {
    "label": "C",
    "text": "特定のユーザーを nojobs グループに追加します。"
  }, {
    "label": "D",
    "text": "特定のユーザーを /etc/at.deny ファイルに追加します。"
  }, {
    "label": "E",
    "text": "atd --deny [user] コマンドを実行します。"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["特定のユーザー"],
  "answerHints": ["特定のユーザーを /etc/at.deny"],
  "answerTexts": ["特定のユーザーを /etc/at.deny ファイルに追加します。"],
  "chap": "第9章 管理タスク"
}, {
  "id": 81,
  "source": "模試102",
  "type": "single",
  "question": "systemd タイマーユニットに関して正しい記述は次のどれですか?",
  "choices": [{
    "label": "A",
    "text": "タイマーユニットは、サービスユニットのファイル内でのみ定義できます。"
  }, {
    "label": "B",
    "text": "タイマーによって実行されるコマンドは、タイマーユニットの [Cmd] セクションで指定されます。"
  }, {
    "label": "C",
    "text": "専用のシステムサービスである systemd-cron がタイマーユニットの実行を処理します。"
  }, {
    "label": "D",
    "text": "タイマーユニットはシステムスコープ内にのみ存在し、ユーザーは利用できません。"
  }, {
    "label": "E",
    "text": "各 systemd タイマーユニットは特定の systemd サービスユニットを制御します。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["systemd タイマーユニットに関して"],
  "answerHints": ["各"],
  "answerTexts": ["各 systemd タイマーユニットは特定の systemd サービスユニットを制御します。"],
  "chap": "第9章 管理タスク"
}, {
  "id": 82,
  "source": "模試102",
  "type": "fill",
  "question": "空白を埋めてください。\nuseradd のどのオプションが新しいユーザーのホームディレクトリを作成し、一連の標準ファイルをプロビジョニングしますか?(値やパラメータを指定せずにオプション名のみを指定します。)",
  "choices": [],
  "answer": ["-m"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空白を埋めてください。\nuseradd"],
  "answerHints": ["-m"],
  "answerTexts": ["-m"],
  "chap": "第9章 管理タスク"
}, {
  "id": 83,
  "source": "模試102",
  "type": "single",
  "question": "システムのタイムゾーンを正しく構成することが重要なのはなぜですか?",
  "choices": [{
    "label": "A",
    "text": "タイムゾーンはチェックサムの計算に含まれており、タイムゾーンを変更すると既存のチェックサムが無効になるためです。"
  }, {
    "label": "B",
    "text": "タイムゾーンはファイルの変更時刻の一部として保存され、ファイルの作成後に変更することはできません。"
  }, {
    "label": "C",
    "text": "環境変数 LANG と LC_MESSAGES は、デフォルトでタイムゾーンに応じて設定されるためです。"
  }, {
    "label": "D",
    "text": "NTP は設定されたタイムゾーンに基づいて近くのサーバーを選択するためです。"
  }, {
    "label": "E",
    "text": "Unix タイムスタンプをローカル時間に変換するには、タイムゾーンの設定に依存するためです。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["システムのタイムゾーン"],
  "answerHints": ["Unix"],
  "answerTexts": ["Unix タイムスタンプをローカル時間に変換するには、タイムゾーンの設定に依存するためです。"],
  "chap": "第9章 管理タスク"
}, {
  "id": 84,
  "source": "模試102",
  "type": "multi",
  "question": "次のフィールドのうち、グローバル /etc/crontab ファイルとユーザー固有の crontab ファイルの両方の標準形式で使用できるのはどれですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "年"
  }, {
    "label": "B",
    "text": "分"
  }, {
    "label": "C",
    "text": "ユーザー名"
  }, {
    "label": "D",
    "text": "有効なグループ ID"
  }, {
    "label": "E",
    "text": "コマンド"
  }],
  "answer": ["B", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のフィールド"],
  "answerHints": ["分", "コマンド"],
  "answerTexts": ["分", "コマンド"],
  "chap": "第9章 管理タスク"
}, {
  "id": 85,
  "source": "模試102",
  "type": "single",
  "question": "次の情報のうち、各ユーザーの /etc/shadow に保存されるのはどれですか。",
  "choices": [{
    "label": "A",
    "text": "ユーザーの最終ログインのタイムスタンプ"
  }, {
    "label": "B",
    "text": "ユーザーの秘密 SSH キー"
  }, {
    "label": "C",
    "text": "ユーザーのハッシュ化されたパスワード"
  }, {
    "label": "D",
    "text": "数値ユーザー ID(UID)"
  }, {
    "label": "E",
    "text": "ユーザーのホームディレクトリへのパス"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次の情報のうち"],
  "answerHints": ["ユーザーのハッシュ"],
  "answerTexts": ["ユーザーのハッシュ化されたパスワード"],
  "chap": "第9章 管理タスク"
}, {
  "id": 86,
  "source": "模試102",
  "type": "single",
  "question": "次のコマンドのうち、すべてのアクティブな systemd タイマーを表示するものはどれですか?",
  "choices": [{
    "label": "A",
    "text": "systemd-timer show"
  }, {
    "label": "B",
    "text": "timectl list"
  }, {
    "label": "C",
    "text": "systemctl -t(原文判読困難)"
  }, {
    "label": "D",
    "text": "systemctl list-timers"
  }, {
    "label": "E",
    "text": "timeq"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、すべてのアクティブ"],
  "answerHints": ["systemctl list"],
  "answerTexts": ["systemctl list-timers"],
  "chap": "第9章 管理タスク"
}, {
  "id": 87,
  "source": "模試102",
  "type": "single",
  "question": "通常ユーザーの UID がグループの GID と同一である場合、次の記述のうち正しいものはどれですか。",
  "choices": [{
    "label": "A",
    "text": "UID は GID よりも優先されるため、ユーザーは使用できますが、グループは使用できなくなります。"
  }, {
    "label": "B",
    "text": "ID の競合による曖昧さを避けるため、ユーザーとグループは利用できません。"
  }, {
    "label": "C",
    "text": "UID と GID は互いに独立しているため、ユーザーとグループは引き続き利用可能です。"
  }, {
    "label": "D",
    "text": "グループ構成に他のメンバーが含まれている場合でも、ユーザーはグループの唯一のメンバーです。"
  }, {
    "label": "E",
    "text": "GID は UID よりも優先されるため、ユーザーは利用できませんがグループは利用できます。"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["通常"],
  "answerHints": ["UID と"],
  "answerTexts": ["UID と GID は互いに独立しているため、ユーザーとグループは引き続き利用可能です。"],
  "chap": "第9章 管理タスク"
}, {
  "id": 88,
  "source": "模試102",
  "type": "single",
  "question": "/etc/passwd のパスワードフィールドにあるどの文字が、暗号化されたパスワードが /etc/shadow に保存されていることを示すために使用されますか?",
  "choices": [{
    "label": "A",
    "text": "*"
  }, {
    "label": "B",
    "text": "-"
  }, {
    "label": "C",
    "text": "s"
  }, {
    "label": "D",
    "text": "#"
  }, {
    "label": "E",
    "text": "x"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/passwd"],
  "answerHints": ["x"],
  "answerTexts": ["x"],
  "chap": "第9章 管理タスク"
}, {
  "id": 89,
  "source": "模試102",
  "type": "single",
  "question": "シャドウパスワードを使用すると、標準のシャドウなしパスワードと比較して、パスワードのセキュリティがどのように向上しますか?",
  "choices": [{
    "label": "A",
    "text": "通常のユーザーはシャドウパスワードのパスワードハッシュにアクセスできません。"
  }, {
    "label": "B",
    "text": "すべてのシャドウパスワードは 45 日間有効で、その後は変更する必要があります。"
  }, {
    "label": "C",
    "text": "システムのホストキーは、すべてのシャドウパスワードの暗号化に使用されます。"
  }, {
    "label": "D",
    "text": "シャドウパスワードは常に、ユーザーの秘密キーと一致する公開キーと組み合わせられます。"
  }, {
    "label": "E",
    "text": "シャドウパスワードはプレーンテキストで保存され、弱いパスワードかどうかをチェックできます。"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["シャドウパスワード"],
  "answerHints": ["通常の"],
  "answerTexts": ["通常のユーザーはシャドウパスワードのパスワードハッシュにアクセスできません。"],
  "chap": "第9章 管理タスク"
}, {
  "id": 90,
  "source": "模試102",
  "type": "multi",
  "question": "次の環境変数のうち、locale.conf で定義できるものはどれですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "LC_ALL"
  }, {
    "label": "B",
    "text": "LC_USERNAME"
  }, {
    "label": "C",
    "text": "LC_UTF8"
  }, {
    "label": "D",
    "text": "LC_GEOGRAPHY"
  }, {
    "label": "E",
    "text": "LC_TIME"
  }],
  "answer": ["A", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次の環境変数のうち"],
  "answerHints": ["LC_ALL", "LC_TIME"],
  "answerTexts": ["LC_ALL", "LC_TIME"],
  "chap": "第9章 管理タスク"
}, {
  "id": 91,
  "source": "模試102",
  "type": "single",
  "question": "iconv コマンドの目的は何ですか?",
  "choices": [{
    "label": "A",
    "text": "ビットマップ画像を、PNG から JPEG など、ある形式から別の形式に変換します。"
  }, {
    "label": "B",
    "text": "ルートディレクトリツリーが、Filesystem Hierarchy Standard(FHS)のすべての規則に準拠していることを確認します。"
  }, {
    "label": "C",
    "text": "ファイルをある文字セットから別の文字セットに変換します。"
  }, {
    "label": "D",
    "text": "ext4 ファイルシステム内の inode のモードを変更します。"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["iconv"],
  "answerHints": ["ファイル"],
  "answerTexts": ["ファイルをある文字セットから別の文字セットに変換します。"],
  "chap": "第9章 管理タスク"
}, {
  "id": 92,
  "source": "模試102",
  "type": "single",
  "question": "次の getent 呼び出しのうち、既存のユーザーをすべて一覧表示するものはどれですか?",
  "choices": [{
    "label": "A",
    "text": "getent homes"
  }, {
    "label": "B",
    "text": "getent uids"
  }, {
    "label": "C",
    "text": "getent passwd"
  }, {
    "label": "D",
    "text": "getent users"
  }, {
    "label": "E",
    "text": "getent logins"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次の getent"],
  "answerHints": ["getent passwd"],
  "answerTexts": ["getent passwd"],
  "chap": "第9章 管理タスク"
}, {
  "id": 93,
  "source": "模試102",
  "type": "single",
  "question": "systemd タイマーユニットには次のどのセクションが存在しますか?",
  "choices": [{
    "label": "A",
    "text": "[Events]"
  }, {
    "label": "B",
    "text": "[Timer]"
  }, {
    "label": "C",
    "text": "[cron]"
  }, {
    "label": "D",
    "text": "[Schedule]"
  }, {
    "label": "E",
    "text": "[Trigger]"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["systemd タイマーユニットには"],
  "answerHints": ["[Timer"],
  "answerTexts": ["[Timer]"],
  "chap": "第9章 管理タスク"
}, {
  "id": 94,
  "source": "模試102",
  "type": "single",
  "question": "次のコマンドのうち、システムのタイムゾーンをカナダ東部時間に設定するものはどれですか?",
  "choices": [{
    "label": "A",
    "text": "localegen -t -f /usr/share/zoneinfo/Canada/Eastern > /etc/locate.tz"
  }, {
    "label": "B",
    "text": "tzconf /etc/localtime"
  }, {
    "label": "C",
    "text": "sysctl -w clock.tz='Canada/Eastern'"
  }, {
    "label": "D",
    "text": "modprobe tz_ca_est"
  }, {
    "label": "E",
    "text": "ln -s /usr/share/zoneinfo/Canada/Eastern /etc/localtime"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、システムのタイムゾーン"],
  "answerHints": ["ln"],
  "answerTexts": ["ln -s /usr/share/zoneinfo/Canada/Eastern /etc/localtime"],
  "chap": "第9章 管理タスク"
}, {
  "id": 95,
  "source": "模試102",
  "type": "multi",
  "question": "useradd で指定できるものは何ですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "ユーザーが sudo を使用して実行できるコマンド。"
  }, {
    "label": "B",
    "text": "ユーザーのホームディレクトリへの絶対パス。"
  }, {
    "label": "C",
    "text": "新しいユーザーが利用できるプリンター。"
  }, {
    "label": "D",
    "text": "新しいアカウントにログインするために使用される SSH キー。"
  }, {
    "label": "E",
    "text": "ユーザーの数値ユーザー ID(UID)。"
  }],
  "answer": ["B", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["useradd"],
  "answerHints": ["ユーザーの", "ユーザーの"],
  "answerTexts": ["ユーザーのホームディレクトリへの絶対パス。", "ユーザーの数値ユーザー ID(UID)。"],
  "chap": "第9章 管理タスク"
}, {
  "id": 96,
  "source": "模試102",
  "type": "single",
  "question": "次のファイルのうち、ユーザーをプライマリグループに割り当てるのはどれですか。",
  "choices": [{
    "label": "A",
    "text": "/etc/pgroup"
  }, {
    "label": "B",
    "text": "/etc/shadow"
  }, {
    "label": "C",
    "text": "/etc/passwd"
  }, {
    "label": "D",
    "text": "/etc/group"
  }, {
    "label": "E",
    "text": "/etc/gshadow"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のファイルのうち、ユーザー"],
  "answerHints": ["/etc/passwd"],
  "answerTexts": ["/etc/passwd"],
  "chap": "第9章 管理タスク"
}, {
  "id": 97,
  "source": "模試102",
  "type": "single",
  "question": "ファイル /etc/localtime について正しいのは何ですか?",
  "choices": [{
    "label": "A",
    "text": "Europe/Berlin のような文字列を含むプレーンテキストファイルです。"
  }, {
    "label": "B",
    "text": "システムの IP アドレスの場所に基づいて NTP サービスによって作成および維持されます。"
  }, {
    "label": "C",
    "text": "これは /sys/device/clock/ltime へのシンボリックリンクであり、常に現在のローカル時刻が含まれます。"
  }, {
    "label": "D",
    "text": "このファイルを変更した後、変更を有効にするには newtzconfig を実行する必要があります。"
  }, {
    "label": "E",
    "text": "/usr/share/zoneinfo/Europe/Berlin などのタイムゾーン情報ファイルへのシンボリックリンクまたはそのコピーです。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ファイル /"],
  "answerHints": ["/usr"],
  "answerTexts": ["/usr/share/zoneinfo/Europe/Berlin などのタイムゾーン情報ファイルへのシンボリックリンクまたはそのコピーです。"],
  "chap": "第9章 管理タスク"
}, {
  "id": 98,
  "source": "模試102",
  "type": "fill",
  "question": "空白を埋めてください。\n存在する場合、cron スケジュールシステムの使用を許可されているすべてのユーザーを含める必要があるファイルはどれですか?(パスを含むファイルの完全な名前を指定します。)",
  "choices": [],
  "answer": ["/etc/cron.allow"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空白を埋めてください。\n存在する"],
  "answerHints": ["/etc/cron.allow"],
  "answerTexts": ["/etc/cron.allow"],
  "chap": "第9章 管理タスク"
}, {
  "id": 99,
  "source": "模試102",
  "type": "single",
  "question": "国際化プログラムのメッセージの言語をポルトガル語(pt)に変更するには、ログインシェルを起動するときに次のコマンドのどれを実行する必要がありますか?",
  "choices": [{
    "label": "A",
    "text": "export LANGUAGE=\"pt\""
  }, {
    "label": "B",
    "text": "export LC_MESSAGES=\"pt\""
  }, {
    "label": "C",
    "text": "export UI_MESSAGES=\"pt\""
  }, {
    "label": "D",
    "text": "export MESSAGE=\"pt\""
  }, {
    "label": "E",
    "text": "export ALL_MESSAGES=\"pt\""
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["国際化"],
  "answerHints": ["export LC_MESSAGES"],
  "answerTexts": ["export LC_MESSAGES=\"pt\""],
  "chap": "第9章 管理タスク"
}, {
  "id": 100,
  "source": "想定",
  "type": "single",
  "question": "/etc/shadowファイルの説明として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ユーザーのホームディレクトリが定義される"
  }, {
    "label": "B",
    "text": "グループメンバーシップが記録される"
  }, {
    "label": "C",
    "text": "ハッシュ化されたユーザーパスワードが格納される"
  }, {
    "label": "D",
    "text": "ユーザーのログイン履歴が記録される"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/shadowファイルの説明として誤ってい"],
  "answerHints": ["ユーザーのホームディレクトリ"],
  "answerTexts": ["ユーザーのホームディレクトリが定義される"],
  "chap": "第9章 管理タスク"
}, {
  "id": 101,
  "source": "想定",
  "type": "single",
  "question": "/etc/shadowファイルの説明として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "グループメンバーシップが記録される"
  }, {
    "label": "B",
    "text": "ユーザーのログイン履歴が記録される"
  }, {
    "label": "C",
    "text": "ハッシュ化されたユーザーパスワードが格納される"
  }, {
    "label": "D",
    "text": "ユーザーのホームディレクトリが定義される"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/shadowファイルの説明として誤ってい"],
  "answerHints": ["ユーザーのログイン"],
  "answerTexts": ["ユーザーのログイン履歴が記録される"],
  "chap": "第9章 管理タスク"
}, {
  "id": 102,
  "source": "想定",
  "type": "single",
  "question": "/etc/shadowファイルの説明として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "グループメンバーシップが記録される"
  }, {
    "label": "B",
    "text": "ユーザーのログイン履歴が記録される"
  }, {
    "label": "C",
    "text": "ハッシュ化されたユーザーパスワードが格納される"
  }, {
    "label": "D",
    "text": "ユーザーのホームディレクトリが定義される"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/shadowファイルの説明として正しいも"],
  "answerHints": ["ハッシュ"],
  "answerTexts": ["ハッシュ化されたユーザーパスワードが格納される"],
  "chap": "第9章 管理タスク"
}, {
  "id": 103,
  "source": "想定",
  "type": "single",
  "question": "/etc/shadowファイルの説明として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ユーザーのログイン履歴が記録される"
  }, {
    "label": "B",
    "text": "ユーザーのホームディレクトリが定義される"
  }, {
    "label": "C",
    "text": "ハッシュ化されたユーザーパスワードが格納される"
  }, {
    "label": "D",
    "text": "グループメンバーシップが記録される"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/shadowファイルの説明として正しいも"],
  "answerHints": ["ハッシュ"],
  "answerTexts": ["ハッシュ化されたユーザーパスワードが格納される"],
  "chap": "第9章 管理タスク"
}, {
  "id": 104,
  "source": "想定",
  "type": "single",
  "question": "/etc/shadowファイルの説明として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ユーザーのホームディレクトリが定義される"
  }, {
    "label": "B",
    "text": "グループメンバーシップが記録される"
  }, {
    "label": "C",
    "text": "ユーザーのログイン履歴が記録される"
  }, {
    "label": "D",
    "text": "ハッシュ化されたユーザーパスワードが格納される"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/shadowファイルの説明として正しいも"],
  "answerHints": ["ハッシュ"],
  "answerTexts": ["ハッシュ化されたユーザーパスワードが格納される"],
  "chap": "第9章 管理タスク"
}, {
  "id": 105,
  "source": "想定",
  "type": "single",
  "question": "/etc/shadowファイルの説明として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ユーザーのホームディレクトリが定義される"
  }, {
    "label": "B",
    "text": "ユーザーのログイン履歴が記録される"
  }, {
    "label": "C",
    "text": "グループメンバーシップが記録される"
  }, {
    "label": "D",
    "text": "ハッシュ化されたユーザーパスワードが格納される"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/shadowファイルの説明として正しいも"],
  "answerHints": ["ハッシュ"],
  "answerTexts": ["ハッシュ化されたユーザーパスワードが格納される"],
  "chap": "第9章 管理タスク"
}, {
  "id": 106,
  "source": "想定",
  "type": "single",
  "question": "/etc/shadowファイルの説明として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ハッシュ化されたユーザーパスワードが格納される"
  }, {
    "label": "B",
    "text": "グループメンバーシップが記録される"
  }, {
    "label": "C",
    "text": "ユーザーのログイン履歴が記録される"
  }, {
    "label": "D",
    "text": "ユーザーのホームディレクトリが定義される"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/shadowファイルの説明として誤ってい"],
  "answerHints": ["グループメンバーシップ"],
  "answerTexts": ["グループメンバーシップが記録される"],
  "chap": "第9章 管理タスク"
}, {
  "id": 107,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\nこの変更を有効にするために、構成に新しい電子メール エイリアスを追加した後、どのコマンドを実行する必要がありますか?(パスを指定せず、必要なすべてのパラメータを含めてコマンドを指定します。)",
  "choices": [],
  "answer": ["newaliases"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\nこの"],
  "answerHints": ["newaliases"],
  "answerTexts": ["newaliases"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 108,
  "source": "模試102",
  "type": "multi",
  "question": "次のコマンドのうち、印刷キュー内のジョブのリストを表示するものはどれですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "cups --list"
  }, {
    "label": "B",
    "text": "lprm -l"
  }, {
    "label": "C",
    "text": "lpstat"
  }, {
    "label": "D",
    "text": "lpr -q"
  }, {
    "label": "E",
    "text": "lpq"
  }],
  "answer": ["C", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、印刷"],
  "answerHints": ["lpstat", "lpq"],
  "answerTexts": ["lpstat", "lpq"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 109,
  "source": "模試102",
  "type": "single",
  "question": "NTP クライアントによって観察され修正される状況は次のどれですか?",
  "choices": [{
    "label": "A",
    "text": "システムクロックとコンピューターのハードウェアクロック間の時間のずれ。"
  }, {
    "label": "B",
    "text": "物理的な場所とタイムゾーンの構成。"
  }, {
    "label": "C",
    "text": "現在のコンピュータの場所のタイムゾーンの変更。"
  }, {
    "label": "D",
    "text": "夏時間に対応するための調整が必要です。"
  }, {
    "label": "E",
    "text": "システムクロックと基準クロック間の時間のずれ。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["NTP"],
  "answerHints": ["システムクロックと基準"],
  "answerTexts": ["システムクロックと基準クロック間の時間のずれ。"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 110,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\nすべての sendmail 互換 MTA で使用できる、MTA のメールキューの内容を一覧表示するために使用されるコマンドはどれですか。(パスやパラメータを指定せずにコマンドのみを指定します。)",
  "choices": [],
  "answer": ["mailq"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\nすべての"],
  "answerHints": ["mailq"],
  "answerTexts": ["mailq"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 111,
  "source": "模試102",
  "type": "multi",
  "question": "date コマンドで実行できるタスクは次のどれですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "システムの日付と時刻を設定します。"
  }, {
    "label": "B",
    "text": "システムの日付を設定しますが、時刻は設定しません。"
  }, {
    "label": "C",
    "text": "2つの日付間の時間範囲を計算します。"
  }, {
    "label": "D",
    "text": "1か月または1年のカレンダーを印刷します。"
  }, {
    "label": "E",
    "text": "特定の形式で時間を表示します。"
  }],
  "answer": ["A", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["date"],
  "answerHints": ["システムの日付と", "特定の"],
  "answerTexts": ["システムの日付と時刻を設定します。", "特定の形式で時間を表示します。"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 112,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\nsystemd に含まれるどのコマンドが、時間やユニット名などの基準で systemd ジャーナルからメッセージを選択することをサポートしていますか?(パスやパラメータを指定せずにコマンドのみを指定してください。)",
  "choices": [],
  "answer": ["journalctl"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\nsystemd"],
  "answerHints": ["journalctl"],
  "answerTexts": ["journalctl"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 113,
  "source": "模試102",
  "type": "multi",
  "question": "systemd-journald を使用するシステムでは、次のコマンドのどれがシステムログに Howdy メッセージを追加しますか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "append Howdy"
  }, {
    "label": "B",
    "text": "logger Howdy"
  }, {
    "label": "C",
    "text": "systemd-cat echo Howdy"
  }, {
    "label": "D",
    "text": "echo Howdy > /dev/journal"
  }, {
    "label": "E",
    "text": "journalctl add Howdy"
  }],
  "answer": ["B", "C"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["systemd-journald を"],
  "answerHints": ["logger", "systemd"],
  "answerTexts": ["logger Howdy", "systemd-cat echo Howdy"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 114,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\nハードウェアクロックをシステムクロックに同期するために使用されるコマンドはどれですか?(パスやパラメータを指定せずにコマンドのみを指定します。)",
  "choices": [],
  "answer": ["hwclock"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\nハードウェアクロック"],
  "answerHints": ["hwclock"],
  "answerTexts": ["hwclock"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 115,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\n/etc/ntp.conf ファイルのどのオプションが、時間情報を照会する外部 NTP ソースを指定しますか?(値やパラメータを指定せずにオプション名のみを指定します。)",
  "choices": [],
  "answer": ["server"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\n/"],
  "answerHints": ["server"],
  "answerTexts": ["server"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 116,
  "source": "模試102",
  "type": "single",
  "question": "次のコマンドのうち、キューに入れられたすべての印刷ジョブを一覧表示するものはどれですか?",
  "choices": [{
    "label": "A",
    "text": "lpd"
  }, {
    "label": "B",
    "text": "lpr"
  }, {
    "label": "C",
    "text": "lp"
  }, {
    "label": "D",
    "text": "lsq"
  }, {
    "label": "E",
    "text": "lpq"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、キュー"],
  "answerHints": ["lpq"],
  "answerTexts": ["lpq"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 117,
  "source": "模試102",
  "type": "multi",
  "question": "次のどれが syslog 機能(ファシリティ)ですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "local5"
  }, {
    "label": "B",
    "text": "accounting"
  }, {
    "label": "C",
    "text": "mail"
  }, {
    "label": "D",
    "text": "postmaster"
  }, {
    "label": "E",
    "text": "remote"
  }],
  "answer": ["A", "C"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のどれが syslog"],
  "answerHints": ["local5", "mail"],
  "answerTexts": ["local5", "mail"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 118,
  "source": "模試102",
  "type": "single",
  "question": "次のプロトコルのうち、オープンリレーという用語に関連するものはどれですか?",
  "choices": [{
    "label": "A",
    "text": "SMTP"
  }, {
    "label": "B",
    "text": "POP3"
  }, {
    "label": "C",
    "text": "NTP"
  }, {
    "label": "D",
    "text": "IMAP"
  }, {
    "label": "E",
    "text": "LDAP"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のプロトコルのうち、オープンリレー"],
  "answerHints": ["SMTP"],
  "answerTexts": ["SMTP"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 119,
  "source": "模試102",
  "type": "fill",
  "question": "空白を記入してください。\nCUPS の設定ファイルが含まれている最上位ディレクトリは何ですか?(ディレクトリへのフルパスを指定してください。)",
  "choices": [],
  "answer": ["/etc/cups/"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空白を記入してく"],
  "answerHints": ["/etc/cups/"],
  "answerTexts": ["/etc/cups/"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 120,
  "source": "模試102",
  "type": "single",
  "question": "systemd ジャーナルには何が保存されますか?",
  "choices": [{
    "label": "A",
    "text": "/var/jlog/ と /var/jlogd/"
  }, {
    "label": "B",
    "text": "/proc/log/ と /proc/klog/"
  }, {
    "label": "C",
    "text": "/run/log/journal/ または /var/log/journal/"
  }, {
    "label": "D",
    "text": "/var/log/syslog.bin または /var/log/syslog.jrn"
  }, {
    "label": "E",
    "text": "/etc/systemd/journal/ または /usr/lib/systemd/journal/"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["systemd ジャーナル"],
  "answerHints": ["/run"],
  "answerTexts": ["/run/log/journal/ または /var/log/journal/"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 121,
  "source": "模試102",
  "type": "multi",
  "question": "journalctl で出力の時間枠を制限するために使用されるパラメータは次のどれですか(2つ選択してください)。",
  "choices": [{
    "label": "A",
    "text": "--since="
  }, {
    "label": "B",
    "text": "--from="
  }, {
    "label": "C",
    "text": "--until="
  }, {
    "label": "D",
    "text": "--upto="
  }, {
    "label": "E",
    "text": "--date="
  }],
  "answer": ["A", "C"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["journalctl"],
  "answerHints": ["--since", "--until"],
  "answerTexts": ["--since=", "--until="],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 122,
  "source": "模試102",
  "type": "single",
  "question": "~/.forward ファイルに関して正しいのは何ですか?",
  "choices": [{
    "label": "A",
    "text": "正しく設定されている場合、~/.forward を使用して各受信メールを1人以上の他の受信者に転送できます。"
  }, {
    "label": "B",
    "text": "~/.forward を編集した後、ユーザーは newaliases を実行してメールサーバーに変更を認識させる必要があります。"
  }, {
    "label": "C",
    "text": "~/.forward を使用すると、root は任意の電子メールアドレスを設定できますが、他のすべてのユーザーは自分のアドレスのみを設定できます。"
  }, {
    "label": "D",
    "text": "~/.forward は MTA が所有しており、ユーザーが書き込みできないため、editaliases コマンドを使用して編集する必要があります。"
  }, {
    "label": "E",
    "text": "デフォルトでは、グループ mailq 内のユーザーの ~/.forward ファイルのみが処理され、他のすべてのユーザーの ~/.forward ファイルは無視されます。"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["~"],
  "answerHints": ["正しく"],
  "answerTexts": ["正しく設定されている場合、~/.forward を使用して各受信メールを1人以上の他の受信者に転送できます。"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 123,
  "source": "模試102",
  "type": "single",
  "question": "sendmail コマンドに関して正しいのは次のうちどれですか?",
  "choices": [{
    "label": "A",
    "text": "どの MTA でも、sendmail コマンドは cron デーモンによって定期的に実行する必要があります。"
  }, {
    "label": "B",
    "text": "systemd を使用する場合、sendmail は relayctl のエイリアスになります。"
  }, {
    "label": "C",
    "text": "sendmail コマンドは、どのメールが正常に送信されたかを示す MTA のキュー履歴を出力します。"
  }, {
    "label": "D",
    "text": "sendmail は MTA がインストールされている場合にのみ使用できます。"
  }, {
    "label": "E",
    "text": "Postfix や Exim を含むすべての一般的な MTA は、sendmail コマンドを提供します。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sendmail"],
  "answerHints": ["Postfix"],
  "answerTexts": ["Postfix や Exim を含むすべての一般的な MTA は、sendmail コマンドを提供します。"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 124,
  "source": "模試102",
  "type": "single",
  "question": "システムログをローテーション、圧縮、メールで送信するために使用されるコマンドはどれですか。",
  "choices": [{
    "label": "A",
    "text": "logrotate"
  }, {
    "label": "B",
    "text": "striplog"
  }, {
    "label": "C",
    "text": "syslogd --rotate"
  }, {
    "label": "D",
    "text": "rotatelog"
  }, {
    "label": "E",
    "text": "logger"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["システムログ"],
  "answerHints": ["logrotate"],
  "answerTexts": ["logrotate"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 125,
  "source": "模試102",
  "type": "fill",
  "question": "空白を入力してください。\nnewaliases によって処理されるファイルはどれですか?(パスを含むファイルの完全な名前を指定します。)",
  "choices": [],
  "answer": ["/etc/aliases"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空白を入力してく"],
  "answerHints": ["/etc/aliases"],
  "answerTexts": ["/etc/aliases"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 126,
  "source": "模試102",
  "type": "multi",
  "question": "chrony 構成ファイルの次のオプションのうち、リモートタイムソースを定義するものはどれですか(2つ選択してください)。",
  "choices": [{
    "label": "A",
    "text": "source"
  }, {
    "label": "B",
    "text": "clock"
  }, {
    "label": "C",
    "text": "remote"
  }, {
    "label": "D",
    "text": "pool"
  }, {
    "label": "E",
    "text": "server"
  }],
  "answer": ["D", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["chrony"],
  "answerHints": ["pool", "server"],
  "answerTexts": ["pool", "server"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 127,
  "source": "模試102",
  "type": "multi",
  "question": "systemd-journald に関する次の記述のうち正しいものはどれですか?(3つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "syslog と互換性がないため、通常の syslog を使用するシステムにインストールすることはできません。"
  }, {
    "label": "B",
    "text": "systemd のメッセージのみを処理し、他のツールのメッセージは処理しません。"
  }, {
    "label": "C",
    "text": "ログメッセージを syslog に渡してさらに処理することができます。"
  }, {
    "label": "D",
    "text": "各メッセージの _UID や _PID などのメタデータを保持します。"
  }, {
    "label": "E",
    "text": "kern、user、auth などの syslog 機能をサポートします。"
  }],
  "answer": ["C", "D", "E"],
  "selectCount": 3,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["systemd-journald に"],
  "answerHints": ["ログメッセージ", "各", "kern"],
  "answerTexts": ["ログメッセージを syslog に渡してさらに処理することができます。", "各メッセージの _UID や _PID などのメタデータを保持します。", "kern、user、auth などの syslog 機能をサポートします。"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 128,
  "source": "模試102",
  "type": "single",
  "question": "初期同期を高速化するために、NTP サーバーへのポーリングの初期間隔を変更する chrony 構成ファイルのどのオプションですか?",
  "choices": [{
    "label": "A",
    "text": "iburst"
  }, {
    "label": "B",
    "text": "quickstart"
  }, {
    "label": "C",
    "text": "fast"
  }, {
    "label": "D",
    "text": "fsync"
  }, {
    "label": "E",
    "text": "flood"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["初期同期を"],
  "answerHints": ["iburst"],
  "answerTexts": ["iburst"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 129,
  "source": "模試102",
  "type": "single",
  "question": "CUPS 構成ディレクトリ内のどのファイルにプリンターの設定が含まれていますか?",
  "choices": [{
    "label": "A",
    "text": "cups-devices.conf"
  }, {
    "label": "B",
    "text": "snmp.conf"
  }, {
    "label": "C",
    "text": "printers.conf"
  }, {
    "label": "D",
    "text": "printcap.conf"
  }, {
    "label": "E",
    "text": "cupsd.conf"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["CUPS"],
  "answerHints": ["printers"],
  "answerTexts": ["printers.conf"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 130,
  "source": "模試102",
  "type": "single",
  "question": "/etc/syslog.conf の次のエントリのうち、すべてのメール関連イベントをファイル /var/log/maillog に書き込み、すべての重要(crit)イベントをリモートサーバー logger.example.com に送信するものはどれですか。",
  "choices": [{
    "label": "A",
    "text": "mail.* /var/log/maillog mail,crit @logger.example.org"
  }, {
    "label": "B",
    "text": "mail.* /var/log/maillog mail.crit syslog://logger.example.org"
  }, {
    "label": "C",
    "text": "mail /var/log/maillog mail.crit @logger.example.org"
  }, {
    "label": "D",
    "text": "mail.* /var/log/maillog mail.crit @logger.example.org"
  }, {
    "label": "E",
    "text": "mail * /var/log/maillog mail crit @logger.example.org"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/syslog"],
  "answerHints": ["mail.* /var/log/maillog mail.crit @logger"],
  "answerTexts": ["mail.* /var/log/maillog mail.crit @logger.example.org"],
  "chap": "第10章 必須システムサービス"
}, {
  "id": 131,
  "source": "模試102",
  "type": "multi",
  "question": "次のコマンドのうち、eth0 ネットワークインターフェイスを介して送受信されたバイト数を表示するものはどれですか(2つ選択してください)。",
  "choices": [{
    "label": "A",
    "text": "route -v via eth0"
  }, {
    "label": "B",
    "text": "ip stats show dev eth0"
  }, {
    "label": "C",
    "text": "netstat -s -i eth0"
  }, {
    "label": "D",
    "text": "ifconfig eth0"
  }, {
    "label": "E",
    "text": "ip -s link show eth0"
  }],
  "answer": ["D", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、eth0"],
  "answerHints": ["ifconfig", "ip -s"],
  "answerTexts": ["ifconfig eth0", "ip -s link show eth0"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 132,
  "source": "模試102",
  "type": "multi",
  "question": "次の nmcli サブコマンドのうちどれが存在しますか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "nmcli ethernet"
  }, {
    "label": "B",
    "text": "nmcli device"
  }, {
    "label": "C",
    "text": "nmcli wifi"
  }, {
    "label": "D",
    "text": "nmcli address"
  }, {
    "label": "E",
    "text": "nmcli connection"
  }],
  "answer": ["B", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次の nmcli"],
  "answerHints": ["nmcli device", "nmcli connection"],
  "answerTexts": ["nmcli device", "nmcli connection"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 133,
  "source": "模試102",
  "type": "multi",
  "question": "次の IPv4 ネットワークのうち、プライベートアドレスの割り当てとプライベートルーティング用に IANA によって予約されているのはどれですか(3つ選択してください)。",
  "choices": [{
    "label": "A",
    "text": "10.0.0.0/8"
  }, {
    "label": "B",
    "text": "127.0.0.0/8"
  }, {
    "label": "C",
    "text": "169.255.0.0/16"
  }, {
    "label": "D",
    "text": "172.16.0.0/12"
  }, {
    "label": "E",
    "text": "192.168.0.0/16"
  }],
  "answer": ["A", "D", "E"],
  "selectCount": 3,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次の IPv4"],
  "answerHints": ["10", "172", "192"],
  "answerTexts": ["10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 134,
  "source": "模試102",
  "type": "multi",
  "question": "NetworkManager は、システムのネットワーク接続に関して次のどの状態を表示できますか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "up"
  }, {
    "label": "B",
    "text": "portal"
  }, {
    "label": "C",
    "text": "full"
  }, {
    "label": "D",
    "text": "login-required"
  }, {
    "label": "E",
    "text": "firewalled"
  }],
  "answer": ["B", "C"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["NetworkManager"],
  "answerHints": ["portal", "full"],
  "answerTexts": ["portal", "full"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 135,
  "source": "模試102",
  "type": "fill",
  "question": "空白を埋めてください。\nローカルシステムのホスト名を設定するために使用されるコマンドはどれですか?(パスやパラメータを指定せずにコマンドのみを指定します。)",
  "choices": [],
  "answer": ["hostname"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空白を埋めてください。\nローカルシステム"],
  "answerHints": ["hostname"],
  "answerTexts": ["hostname"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 136,
  "source": "模試102",
  "type": "single",
  "question": "/etc/nsswitch.conf ファイルでは次の記述のうちどれが有効ですか?",
  "choices": [{
    "label": "A",
    "text": "multi on"
  }, {
    "label": "B",
    "text": "192.168.168.4 dns-server"
  }, {
    "label": "C",
    "text": "namespaces: net mount procs"
  }, {
    "label": "D",
    "text": "include /etc/nsswitch.d/"
  }, {
    "label": "E",
    "text": "hosts: files dns"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/nsswitch"],
  "answerHints": ["hosts"],
  "answerTexts": ["hosts: files dns"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 137,
  "source": "模試102",
  "type": "multi",
  "question": "nmcli connection show に表示される次の接続タイプのうち、NetworkManager に存在する可能性があるのはどれですか?(3つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "tcp"
  }, {
    "label": "B",
    "text": "ethernet"
  }, {
    "label": "C",
    "text": "wifi"
  }, {
    "label": "D",
    "text": "ipv6"
  }, {
    "label": "E",
    "text": "bridge"
  }],
  "answer": ["B", "C", "E"],
  "selectCount": 3,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["nmcli connection"],
  "answerHints": ["ethernet", "wifi", "bridge"],
  "answerTexts": ["ethernet", "wifi", "bridge"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 138,
  "source": "模試102",
  "type": "fill",
  "question": "空欄補充。\n/etc/network/interfaces や /etc/sysconfig/network-scripts/ifcfg-eth0 などのディストリビューション固有の設定に従ってネットワークインターフェイスを有効にするコマンドは何ですか?(パスやパラメータを指定せずにコマンドのみを指定してください。)",
  "choices": [],
  "answer": ["ifup"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄補充。\n/"],
  "answerHints": ["ifup"],
  "answerTexts": ["ifup"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 139,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\nNetworkManager に含まれるどのコマンドが、コマンドラインで NetworkManager に簡単にアクセスできるようにする curses アプリケーションですか?(パスやパラメータを指定せずにコマンドのみを指定します。)",
  "choices": [],
  "answer": ["nmtui"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\nNetworkManager"],
  "answerHints": ["nmtui"],
  "answerTexts": ["nmtui"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 140,
  "source": "模試102",
  "type": "single",
  "question": "Linux ワークステーションで、route コマンドを実行するとルーティングテーブルが表示されるまでに長い時間がかかります。これは以下のどのエラーを示していますか?",
  "choices": [{
    "label": "A",
    "text": "ローカルルーティング情報が破損している可能性があるため、ルーティングプロトコルを使用して再検証する必要があります。"
  }, {
    "label": "B",
    "text": "ルーティングテーブル内のルータの1つが利用できないため、自動ルータ障害検出メカニズム(ARF-D)がタイムアウトを待機しています。"
  }, {
    "label": "C",
    "text": "誤って複数のデフォルトルータが存在する場合、ネットワーク上でデフォルトルータの選択を実行し、1つのルータをデフォルトとして選択する必要があります。"
  }, {
    "label": "D",
    "text": "Linux カーネルルーティングデーモン(LKRD)が実行されていないため、init スクリプトまたは systemd ユニットを使用して起動する必要があります。"
  }, {
    "label": "E",
    "text": "デフォルトではルートがルーターと宛先の名前を解決しようとするため、DNS 解決が機能していない可能性があり、タイムアウトが発生する可能性があります。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["Linux"],
  "answerHints": ["デフォルト"],
  "answerTexts": ["デフォルトではルートがルーターと宛先の名前を解決しようとするため、DNS 解決が機能していない可能性があり、タイムアウトが発生する可能性があります。"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 141,
  "source": "模試102",
  "type": "multi",
  "question": "サブネット 203.0.113.64/28 の有効なホストアドレスは次のどれですか。(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "203.0.113.64"
  }, {
    "label": "B",
    "text": "203.0.113.78"
  }, {
    "label": "C",
    "text": "203.0.113.65"
  }, {
    "label": "D",
    "text": "203.0.113.80"
  }, {
    "label": "E",
    "text": "203.0.113.81"
  }],
  "answer": ["B", "C"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["サブネット"],
  "answerHints": ["203.0.113.78", "203.0.113.65"],
  "answerTexts": ["203.0.113.78", "203.0.113.65"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 142,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\nオプションに応じて、開いている TCP 接続、ルーティングテーブル、およびネットワークインターフェイスの統計情報を表示できるコマンドは何ですか。(パスやパラメータを指定せずにコマンドのみを指定します。)",
  "choices": [],
  "answer": ["netstat"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\nオプション"],
  "answerHints": ["netstat"],
  "answerTexts": ["netstat"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 143,
  "source": "模試102",
  "type": "single",
  "question": "次のコマンドについて正しいのは何ですか?\nnmcli device wifi connect WIFIoI",
  "choices": [{
    "label": "A",
    "text": "NetworkManager は、SSID WIFIoI の新しいパブリックホットスポットを開きます。"
  }, {
    "label": "B",
    "text": "NetworkManager は、WIFIoI という名前の未構成の新しい仮想ネットワークインターフェイスを作成します。"
  }, {
    "label": "C",
    "text": "NetworkManager は新しい WiFi 接続 WIFIoI を作成し、アクティブ化します。"
  }, {
    "label": "D",
    "text": "NetworkManager は、接続 WIFIoI が存在しない場合はエラーを返します。"
  }, {
    "label": "E",
    "text": "WIFIoI は無効な Wi-Fi デバイスであるため、NetworkManager はエラーを返します。"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドについて"],
  "answerHints": ["NetworkManager は新しい"],
  "answerTexts": ["NetworkManager は新しい WiFi 接続 WIFIoI を作成し、アクティブ化します。"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 144,
  "source": "模試102",
  "type": "multi",
  "question": "次のコマンドのうち、システムの既存のディストリビューション固有の構成ファイルに基づいてネットワークインターフェイスを構成するものはどれですか。(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "ifconf"
  }, {
    "label": "B",
    "text": "ifdown"
  }, {
    "label": "C",
    "text": "ifpause"
  }, {
    "label": "D",
    "text": "ifstart"
  }, {
    "label": "E",
    "text": "ifup"
  }],
  "answer": ["B", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、システムの既存の"],
  "answerHints": ["ifdown", "ifup"],
  "answerTexts": ["ifdown", "ifup"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 145,
  "source": "模試102",
  "type": "multi",
  "question": "ディストリビューションのメカニズムを使用してネットワークインターフェイスを構成する Linux システム上の NetworkManager について正しいのは次のうちどれですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "NetworkManager は、NetworkManager によって明示的に管理されない限り、すべてのネットワークインターフェイスを DHCP を使用するように再構成します。"
  }, {
    "label": "B",
    "text": "NetworkManager は、管理するインターフェースごとに明示的に有効にする必要があります。"
  }, {
    "label": "C",
    "text": "NetworkManager は、デフォルトでは、すでに設定されているインターフェースを変更しません。"
  }, {
    "label": "D",
    "text": "NetworkManager は、NetworkManager によって設定されていないすべてのインターフェースを無効にします。"
  }, {
    "label": "E",
    "text": "NetworkManager は、ディストリビューションのネットワークインターフェイス構成を使用するように構成できます。"
  }],
  "answer": ["C", "E"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ディストリビューション"],
  "answerHints": ["NetworkManager は、デフォルト", "NetworkManager は、ディストリビューション"],
  "answerTexts": ["NetworkManager は、デフォルトでは、すでに設定されているインターフェースを変更しません。", "NetworkManager は、ディストリビューションのネットワークインターフェイス構成を使用するように構成できます。"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 146,
  "source": "模試102",
  "type": "multi",
  "question": "システムの IP ルーティングテーブルからデフォルトゲートウェイを削除するコマンドはどれですか(2つ選択してください)。",
  "choices": [{
    "label": "A",
    "text": "ifconfig unset default"
  }, {
    "label": "B",
    "text": "route del default"
  }, {
    "label": "C",
    "text": "ip route del default"
  }, {
    "label": "D",
    "text": "netstat -r default"
  }, {
    "label": "E",
    "text": "sysctl ipv4.default_gw=0"
  }],
  "answer": ["B", "C"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["システムの IP"],
  "answerHints": ["route", "ip"],
  "answerTexts": ["route del default", "ip route del default"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 147,
  "source": "模試102",
  "type": "single",
  "question": "DNS デバッグに使用される次のツールのうち、どれがネームサーバーからの応答だけでなく、クエリの詳細も報告しますか?",
  "choices": [{
    "label": "A",
    "text": "dnsq"
  }, {
    "label": "B",
    "text": "hostname"
  }, {
    "label": "C",
    "text": "dig"
  }, {
    "label": "D",
    "text": "dnslookup"
  }, {
    "label": "E",
    "text": "zoneinfo"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["DNS"],
  "answerHints": ["dig"],
  "answerTexts": ["dig"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 148,
  "source": "模試102",
  "type": "single",
  "question": "IPv6 ヘッダーのホップリミットフィールドに関して正しいのは何ですか?",
  "choices": [{
    "label": "A",
    "text": "パッケージの輸送中はフィールドは変更されません。"
  }, {
    "label": "B",
    "text": "フィールドはホップバイホップ拡張ヘッダー内で送信されます。"
  }, {
    "label": "C",
    "text": "パケットを転送する各ルータは、フィールドの値を増加させます。"
  }, {
    "label": "D",
    "text": "パケットを転送する各ルータは、フィールドの値を減らします。"
  }, {
    "label": "E",
    "text": "マルチキャストパッケージの場合、フィールドの値は常に 1 になります。"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPv6 ヘッダー"],
  "answerHints": ["パケットを転送する各ルータは、フィールドの値を減らしま"],
  "answerTexts": ["パケットを転送する各ルータは、フィールドの値を減らします。"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 149,
  "source": "模試102",
  "type": "multi",
  "question": "/etc/resolv.conf ファイルで使用できるキーワードは次のうちどれですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "substitute"
  }, {
    "label": "B",
    "text": "lookup"
  }, {
    "label": "C",
    "text": "search"
  }, {
    "label": "D",
    "text": "nameserver"
  }, {
    "label": "E",
    "text": "method"
  }],
  "answer": ["C", "D"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/resolv.conf ファイル"],
  "answerHints": ["search", "nameserver"],
  "answerTexts": ["search", "nameserver"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 150,
  "source": "模試102",
  "type": "single",
  "question": "ping コマンドはデフォルトでどのように機能しますか?",
  "choices": [{
    "label": "A",
    "text": "ICMP エコー要求をリモートホストに送信し、ICMP エコー応答の受信を待機します。"
  }, {
    "label": "B",
    "text": "リモートホストに ARP 要求を送信し、ARP 応答の受信を待機します。"
  }, {
    "label": "C",
    "text": "TCP SYN パケットをリモートホストに送信し、TCP ACK 応答の受信を待機します。"
  }, {
    "label": "D",
    "text": "ブロードキャストパケットをネット上のすべてのホストに送信し、ターゲットシステムからの応答などを受信するまで待機します。"
  }, {
    "label": "E",
    "text": "リモートホストのポート 0 に UDP パケットを送信し、UDP エラー応答の受信を待機します。"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ping"],
  "answerHints": ["ICMP"],
  "answerTexts": ["ICMP エコー要求をリモートホストに送信し、ICMP エコー応答の受信を待機します。"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 151,
  "source": "模試102",
  "type": "single",
  "question": "HTTPS サービスで使用される標準化された TCP ポートはどれですか?",
  "choices": [{
    "label": "A",
    "text": "25"
  }, {
    "label": "B",
    "text": "80"
  }, {
    "label": "C",
    "text": "8080"
  }, {
    "label": "D",
    "text": "443"
  }, {
    "label": "E",
    "text": "636"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["HTTPS"],
  "answerHints": ["443"],
  "answerTexts": ["443"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 152,
  "source": "模試102",
  "type": "single",
  "question": "IPv6 について正しいのは次のうちどれですか?",
  "choices": [{
    "label": "A",
    "text": "IPv6 ではブロードキャストアドレスはサポートされなくなりました。"
  }, {
    "label": "B",
    "text": "IPv6 では、ほとんどのサービスの TCP ポート番号が変更されました。"
  }, {
    "label": "C",
    "text": "IPv4 アドレスは IPv6 でも変更なく使用できます。"
  }, {
    "label": "D",
    "text": "IPv6 はマルチキャストアドレスをサポートしなくなりました。"
  }, {
    "label": "E",
    "text": "IPv6 では、UDP と TCP が Rapid Transmission Protocol RTP に置き換えられました。"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPv6 について"],
  "answerHints": ["IPv6 ではブロードキャストアドレス"],
  "answerTexts": ["IPv6 ではブロードキャストアドレスはサポートされなくなりました。"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 153,
  "source": "模試102",
  "type": "single",
  "question": "次のどれが有効な IPv6 アドレスですか?",
  "choices": [{
    "label": "A",
    "text": "2001:db8:0g21::1"
  }, {
    "label": "B",
    "text": "2001::db8:4581::1"
  }, {
    "label": "C",
    "text": "2001:db8:3241::1"
  }, {
    "label": "D",
    "text": "2001%db8%9990%%1"
  }, {
    "label": "E",
    "text": "2001.db8.819f..1"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のどれが有効な"],
  "answerHints": ["2001:db8:3241"],
  "answerTexts": ["2001:db8:3241::1"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 154,
  "source": "模試102",
  "type": "single",
  "question": "IPv4 サブネット 192.168.2.128/26 内の一意のホストに使用できる IP アドレスの数はいくつですか?",
  "choices": [{
    "label": "A",
    "text": "6"
  }, {
    "label": "B",
    "text": "14"
  }, {
    "label": "C",
    "text": "30"
  }, {
    "label": "D",
    "text": "62"
  }, {
    "label": "E",
    "text": "126"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPv4"],
  "answerHints": ["62"],
  "answerTexts": ["62"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 155,
  "source": "模試102",
  "type": "multi",
  "question": "ip コマンドの使用の結果として、次のどの変更が発生する可能性がありますか?(3つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "ネットワークインターフェイスがアクティブまたは非アクティブになる場合があります。"
  }, {
    "label": "B",
    "text": "リゾルバ構成に新しいネームサーバーが追加される場合があります。"
  }, {
    "label": "C",
    "text": "システムのホスト名が変更される場合があります。"
  }, {
    "label": "D",
    "text": "IP アドレスは変更される可能性があります。"
  }, {
    "label": "E",
    "text": "ルーティングテーブルが変更される場合があります。"
  }],
  "answer": ["A", "D", "E"],
  "selectCount": 3,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ip コマンドの"],
  "answerHints": ["ネットワークインターフェイス", "IP", "ルーティングテーブル"],
  "answerTexts": ["ネットワークインターフェイスがアクティブまたは非アクティブになる場合があります。", "IP アドレスは変更される可能性があります。", "ルーティングテーブルが変更される場合があります。"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 156,
  "source": "模試102",
  "type": "fill",
  "question": "空欄補充。\n以前は非アクティブだったネットワークインターフェイス eth0 をアクティブにするためのコマンド\nip link set ____ dev eth0 に欠けているパラメータはどれですか?(コマンド、パス、または追加オプションを指定せずにパラメータのみを指定します。)",
  "choices": [],
  "answer": ["up"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄補充。\n以前は"],
  "answerHints": ["up"],
  "answerTexts": ["up"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 157,
  "source": "想定",
  "type": "single",
  "question": "ssコマンドで待ち受け中のTCPポートを表示するオプションの組み合わせはどれか。",
  "choices": [{
    "label": "A",
    "text": "-axnp"
  }, {
    "label": "B",
    "text": "-alnp"
  }, {
    "label": "C",
    "text": "-tlnp"
  }, {
    "label": "D",
    "text": "-ulnp"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ssコマンド"],
  "answerHints": ["-tlnp"],
  "answerTexts": ["-tlnp"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 158,
  "source": "想定",
  "type": "single",
  "question": "/etc/hostsファイルの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ファイアウォールのルールを定義する"
  }, {
    "label": "B",
    "text": "ネットワークインターフェースを設定する"
  }, {
    "label": "C",
    "text": "DNSサーバーのアドレスを設定する"
  }, {
    "label": "D",
    "text": "ホスト名とIPアドレスの静的な対応を定義する"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/hosts"],
  "answerHints": ["ホスト"],
  "answerTexts": ["ホスト名とIPアドレスの静的な対応を定義する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 159,
  "source": "想定",
  "type": "single",
  "question": "TCPの3ウェイハンドシェイクの正しい順序はどれか。",
  "choices": [{
    "label": "A",
    "text": "SYN → SYN-ACK → ACK"
  }, {
    "label": "B",
    "text": "SYN → ACK → SYN-ACK"
  }, {
    "label": "C",
    "text": "SYN-ACK → SYN → ACK"
  }, {
    "label": "D",
    "text": "ACK → SYN → SYN-ACK"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["TCPの"],
  "answerHints": ["SYN → SYN"],
  "answerTexts": ["SYN → SYN-ACK → ACK"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 160,
  "source": "想定",
  "type": "single",
  "question": "ポート番号443が使用するプロトコルはどれか。",
  "choices": [{
    "label": "A",
    "text": "HTTPS"
  }, {
    "label": "B",
    "text": "HTTP"
  }, {
    "label": "C",
    "text": "FTP"
  }, {
    "label": "D",
    "text": "SSH"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ポート"],
  "answerHints": ["HTTPS"],
  "answerTexts": ["HTTPS"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 161,
  "source": "想定",
  "type": "single",
  "question": "/etc/resolv.confの役割として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ネットワークインターフェースの設定"
  }, {
    "label": "B",
    "text": "DNSリゾルバの設定（参照するDNSサーバーの指定）"
  }, {
    "label": "C",
    "text": "ルーティングテーブルの設定"
  }, {
    "label": "D",
    "text": "ホスト名とIPアドレスの静的マッピング"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/resolv.confの役割として正しいも"],
  "answerHints": ["DNS"],
  "answerTexts": ["DNSリゾルバの設定（参照するDNSサーバーの指定）"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 162,
  "source": "想定",
  "type": "single",
  "question": "IPアドレスとサブネットマスクの組み合わせ192.168.1.0/24において、ホスト部のビット数はいくつか。",
  "choices": [{
    "label": "A",
    "text": "24ビット"
  }, {
    "label": "B",
    "text": "16ビット"
  }, {
    "label": "C",
    "text": "8ビット"
  }, {
    "label": "D",
    "text": "32ビット"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPアドレス"],
  "answerHints": ["8"],
  "answerTexts": ["8ビット"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 163,
  "source": "想定",
  "type": "single",
  "question": "TCPの3ウェイハンドシェイクの正しい順序はどれか。",
  "choices": [{
    "label": "A",
    "text": "SYN → ACK → SYN-ACK"
  }, {
    "label": "B",
    "text": "SYN → SYN-ACK → ACK"
  }, {
    "label": "C",
    "text": "SYN-ACK → SYN → ACK"
  }, {
    "label": "D",
    "text": "ACK → SYN → SYN-ACK"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["TCPの"],
  "answerHints": ["SYN → SYN"],
  "answerTexts": ["SYN → SYN-ACK → ACK"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 164,
  "source": "想定",
  "type": "single",
  "question": "ipコマンドでネットワークインターフェースの情報を表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "ip addr show"
  }, {
    "label": "B",
    "text": "ip config all"
  }, {
    "label": "C",
    "text": "ip interface list"
  }, {
    "label": "D",
    "text": "ip net show"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ipコマンドで"],
  "answerHints": ["ip addr"],
  "answerTexts": ["ip addr show"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 165,
  "source": "想定",
  "type": "single",
  "question": "IPアドレスとサブネットマスクの組み合わせ192.168.1.0/24において、ホスト部のビット数はいくつか。",
  "choices": [{
    "label": "A",
    "text": "32ビット"
  }, {
    "label": "B",
    "text": "16ビット"
  }, {
    "label": "C",
    "text": "24ビット"
  }, {
    "label": "D",
    "text": "8ビット"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPアドレス"],
  "answerHints": ["8"],
  "answerTexts": ["8ビット"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 166,
  "source": "想定",
  "type": "single",
  "question": "ssコマンドで待ち受け中のTCPポートを表示するオプションの組み合わせはどれか。",
  "choices": [{
    "label": "A",
    "text": "-alnp"
  }, {
    "label": "B",
    "text": "-ulnp"
  }, {
    "label": "C",
    "text": "-axnp"
  }, {
    "label": "D",
    "text": "-tlnp"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ssコマンド"],
  "answerHints": ["-tlnp"],
  "answerTexts": ["-tlnp"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 167,
  "source": "想定",
  "type": "single",
  "question": "TCPの3ウェイハンドシェイクの正しい順序はどれか。",
  "choices": [{
    "label": "A",
    "text": "SYN → ACK → SYN-ACK"
  }, {
    "label": "B",
    "text": "ACK → SYN → SYN-ACK"
  }, {
    "label": "C",
    "text": "SYN-ACK → SYN → ACK"
  }, {
    "label": "D",
    "text": "SYN → SYN-ACK → ACK"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["TCPの"],
  "answerHints": ["SYN → SYN"],
  "answerTexts": ["SYN → SYN-ACK → ACK"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 168,
  "source": "想定",
  "type": "single",
  "question": "/etc/hostsファイルの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "DNSサーバーのアドレスを設定する"
  }, {
    "label": "B",
    "text": "ネットワークインターフェースを設定する"
  }, {
    "label": "C",
    "text": "ホスト名とIPアドレスの静的な対応を定義する"
  }, {
    "label": "D",
    "text": "ファイアウォールのルールを定義する"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/hosts"],
  "answerHints": ["ホスト"],
  "answerTexts": ["ホスト名とIPアドレスの静的な対応を定義する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 169,
  "source": "想定",
  "type": "single",
  "question": "TCPの3ウェイハンドシェイクの正しい順序はどれか。",
  "choices": [{
    "label": "A",
    "text": "ACK → SYN → SYN-ACK"
  }, {
    "label": "B",
    "text": "SYN → SYN-ACK → ACK"
  }, {
    "label": "C",
    "text": "SYN-ACK → SYN → ACK"
  }, {
    "label": "D",
    "text": "SYN → ACK → SYN-ACK"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["TCPの"],
  "answerHints": ["SYN → SYN"],
  "answerTexts": ["SYN → SYN-ACK → ACK"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 170,
  "source": "想定",
  "type": "single",
  "question": "デフォルトゲートウェイを設定するipコマンドの記述として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ip gateway set 192.168.1.1"
  }, {
    "label": "B",
    "text": "ip default-route 192.168.1.1"
  }, {
    "label": "C",
    "text": "ip net gateway 192.168.1.1"
  }, {
    "label": "D",
    "text": "ip route add default via 192.168.1.1"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["デフォルトゲートウェイを設定するipコマンドの記述として誤ってい"],
  "answerHints": ["ip net"],
  "answerTexts": ["ip net gateway 192.168.1.1"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 171,
  "source": "想定",
  "type": "single",
  "question": "デフォルトゲートウェイを設定するipコマンドの記述として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ip default-route 192.168.1.1"
  }, {
    "label": "B",
    "text": "ip route add default via 192.168.1.1"
  }, {
    "label": "C",
    "text": "ip gateway set 192.168.1.1"
  }, {
    "label": "D",
    "text": "ip net gateway 192.168.1.1"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["デフォルトゲートウェイを設定するipコマンドの記述として正しいも"],
  "answerHints": ["ip route"],
  "answerTexts": ["ip route add default via 192.168.1.1"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 172,
  "source": "想定",
  "type": "single",
  "question": "IPアドレスとサブネットマスクの組み合わせ192.168.1.0/24において、ホスト部のビット数はいくつか。",
  "choices": [{
    "label": "A",
    "text": "32ビット"
  }, {
    "label": "B",
    "text": "8ビット"
  }, {
    "label": "C",
    "text": "16ビット"
  }, {
    "label": "D",
    "text": "24ビット"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPアドレス"],
  "answerHints": ["8"],
  "answerTexts": ["8ビット"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 173,
  "source": "想定",
  "type": "single",
  "question": "/etc/hostsファイルの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ホスト名とIPアドレスの静的な対応を定義する"
  }, {
    "label": "B",
    "text": "ファイアウォールのルールを定義する"
  }, {
    "label": "C",
    "text": "DNSサーバーのアドレスを設定する"
  }, {
    "label": "D",
    "text": "ネットワークインターフェースを設定する"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/hosts"],
  "answerHints": ["ホスト"],
  "answerTexts": ["ホスト名とIPアドレスの静的な対応を定義する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 174,
  "source": "想定",
  "type": "single",
  "question": "ssコマンドで待ち受け中のTCPポートを表示するオプションの組み合わせはどれか。",
  "choices": [{
    "label": "A",
    "text": "-ulnp"
  }, {
    "label": "B",
    "text": "-axnp"
  }, {
    "label": "C",
    "text": "-alnp"
  }, {
    "label": "D",
    "text": "-tlnp"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ssコマンド"],
  "answerHints": ["-tlnp"],
  "answerTexts": ["-tlnp"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 175,
  "source": "想定",
  "type": "single",
  "question": "/etc/resolv.confの役割として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ホスト名とIPアドレスの静的マッピング"
  }, {
    "label": "B",
    "text": "ネットワークインターフェースの設定"
  }, {
    "label": "C",
    "text": "DNSリゾルバの設定（参照するDNSサーバーの指定）"
  }, {
    "label": "D",
    "text": "ルーティングテーブルの設定"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/resolv.confの役割として誤ってい"],
  "answerHints": ["ネットワークインターフェース"],
  "answerTexts": ["ネットワークインターフェースの設定"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 176,
  "source": "想定",
  "type": "single",
  "question": "IPアドレスとサブネットマスクの組み合わせ192.168.1.0/24において、ホスト部のビット数はいくつか。",
  "choices": [{
    "label": "A",
    "text": "32ビット"
  }, {
    "label": "B",
    "text": "24ビット"
  }, {
    "label": "C",
    "text": "8ビット"
  }, {
    "label": "D",
    "text": "16ビット"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPアドレス"],
  "answerHints": ["8"],
  "answerTexts": ["8ビット"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 177,
  "source": "想定",
  "type": "single",
  "question": "TCPの3ウェイハンドシェイクの正しい順序はどれか。",
  "choices": [{
    "label": "A",
    "text": "SYN → SYN-ACK → ACK"
  }, {
    "label": "B",
    "text": "SYN-ACK → SYN → ACK"
  }, {
    "label": "C",
    "text": "SYN → ACK → SYN-ACK"
  }, {
    "label": "D",
    "text": "ACK → SYN → SYN-ACK"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["TCPの"],
  "answerHints": ["SYN → SYN"],
  "answerTexts": ["SYN → SYN-ACK → ACK"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 178,
  "source": "想定",
  "type": "single",
  "question": "IPアドレスとサブネットマスクの組み合わせ192.168.1.0/24において、ホスト部のビット数はいくつか。",
  "choices": [{
    "label": "A",
    "text": "16ビット"
  }, {
    "label": "B",
    "text": "24ビット"
  }, {
    "label": "C",
    "text": "32ビット"
  }, {
    "label": "D",
    "text": "8ビット"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPアドレス"],
  "answerHints": ["8"],
  "answerTexts": ["8ビット"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 179,
  "source": "想定",
  "type": "single",
  "question": "ipコマンドでネットワークインターフェースの情報を表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "ip interface list"
  }, {
    "label": "B",
    "text": "ip config all"
  }, {
    "label": "C",
    "text": "ip addr show"
  }, {
    "label": "D",
    "text": "ip net show"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ipコマンドで"],
  "answerHints": ["ip addr"],
  "answerTexts": ["ip addr show"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 180,
  "source": "想定",
  "type": "single",
  "question": "/etc/resolv.confの役割として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "DNSリゾルバの設定（参照するDNSサーバーの指定）"
  }, {
    "label": "B",
    "text": "ルーティングテーブルの設定"
  }, {
    "label": "C",
    "text": "ホスト名とIPアドレスの静的マッピング"
  }, {
    "label": "D",
    "text": "ネットワークインターフェースの設定"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/resolv.confの役割として正しいも"],
  "answerHints": ["DNS"],
  "answerTexts": ["DNSリゾルバの設定（参照するDNSサーバーの指定）"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 181,
  "source": "想定",
  "type": "single",
  "question": "/etc/resolv.confの役割として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ルーティングテーブルの設定"
  }, {
    "label": "B",
    "text": "DNSリゾルバの設定（参照するDNSサーバーの指定）"
  }, {
    "label": "C",
    "text": "ネットワークインターフェースの設定"
  }, {
    "label": "D",
    "text": "ホスト名とIPアドレスの静的マッピング"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/resolv.confの役割として誤ってい"],
  "answerHints": ["ホスト"],
  "answerTexts": ["ホスト名とIPアドレスの静的マッピング"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 182,
  "source": "想定",
  "type": "single",
  "question": "ipコマンドでネットワークインターフェースの情報を表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "ip config all"
  }, {
    "label": "B",
    "text": "ip addr show"
  }, {
    "label": "C",
    "text": "ip interface list"
  }, {
    "label": "D",
    "text": "ip net show"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ipコマンドで"],
  "answerHints": ["ip addr"],
  "answerTexts": ["ip addr show"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 183,
  "source": "想定",
  "type": "single",
  "question": "/etc/resolv.confの役割として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "DNSリゾルバの設定（参照するDNSサーバーの指定）"
  }, {
    "label": "B",
    "text": "ルーティングテーブルの設定"
  }, {
    "label": "C",
    "text": "ネットワークインターフェースの設定"
  }, {
    "label": "D",
    "text": "ホスト名とIPアドレスの静的マッピング"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/resolv.confの役割として正しいも"],
  "answerHints": ["DNS"],
  "answerTexts": ["DNSリゾルバの設定（参照するDNSサーバーの指定）"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 184,
  "source": "想定",
  "type": "single",
  "question": "/etc/hostsファイルの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ホスト名とIPアドレスの静的な対応を定義する"
  }, {
    "label": "B",
    "text": "DNSサーバーのアドレスを設定する"
  }, {
    "label": "C",
    "text": "ファイアウォールのルールを定義する"
  }, {
    "label": "D",
    "text": "ネットワークインターフェースを設定する"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/hosts"],
  "answerHints": ["ホスト"],
  "answerTexts": ["ホスト名とIPアドレスの静的な対応を定義する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 185,
  "source": "想定",
  "type": "single",
  "question": "ipコマンドでネットワークインターフェースの情報を表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "ip config all"
  }, {
    "label": "B",
    "text": "ip interface list"
  }, {
    "label": "C",
    "text": "ip net show"
  }, {
    "label": "D",
    "text": "ip addr show"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ipコマンドで"],
  "answerHints": ["ip addr"],
  "answerTexts": ["ip addr show"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 186,
  "source": "想定",
  "type": "single",
  "question": "/etc/hostsファイルの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ネットワークインターフェースを設定する"
  }, {
    "label": "B",
    "text": "DNSサーバーのアドレスを設定する"
  }, {
    "label": "C",
    "text": "ファイアウォールのルールを定義する"
  }, {
    "label": "D",
    "text": "ホスト名とIPアドレスの静的な対応を定義する"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/hosts"],
  "answerHints": ["ホスト"],
  "answerTexts": ["ホスト名とIPアドレスの静的な対応を定義する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 187,
  "source": "想定",
  "type": "single",
  "question": "ipコマンドでネットワークインターフェースの情報を表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "ip interface list"
  }, {
    "label": "B",
    "text": "ip config all"
  }, {
    "label": "C",
    "text": "ip net show"
  }, {
    "label": "D",
    "text": "ip addr show"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ipコマンドで"],
  "answerHints": ["ip addr"],
  "answerTexts": ["ip addr show"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 188,
  "source": "想定",
  "type": "single",
  "question": "デフォルトゲートウェイを設定するipコマンドの記述として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ip net gateway 192.168.1.1"
  }, {
    "label": "B",
    "text": "ip route add default via 192.168.1.1"
  }, {
    "label": "C",
    "text": "ip gateway set 192.168.1.1"
  }, {
    "label": "D",
    "text": "ip default-route 192.168.1.1"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["デフォルトゲートウェイを設定するipコマンドの記述として正しいも"],
  "answerHints": ["ip route"],
  "answerTexts": ["ip route add default via 192.168.1.1"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 189,
  "source": "想定",
  "type": "single",
  "question": "ポート番号443が使用するプロトコルはどれか。",
  "choices": [{
    "label": "A",
    "text": "SSH"
  }, {
    "label": "B",
    "text": "HTTP"
  }, {
    "label": "C",
    "text": "FTP"
  }, {
    "label": "D",
    "text": "HTTPS"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ポート"],
  "answerHints": ["HTTPS"],
  "answerTexts": ["HTTPS"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 190,
  "source": "想定",
  "type": "single",
  "question": "nmcliコマンドの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "NetworkManagerをコマンドラインから操作する"
  }, {
    "label": "B",
    "text": "パケットキャプチャを行う"
  }, {
    "label": "C",
    "text": "DNSキャッシュをクリアする"
  }, {
    "label": "D",
    "text": "ネットワークの帯域幅を測定する"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["nmcliコマンドの用途として正しいも"],
  "answerHints": ["NetworkManager"],
  "answerTexts": ["NetworkManagerをコマンドラインから操作する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 191,
  "source": "想定",
  "type": "single",
  "question": "nmcliコマンドの用途として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "パケットキャプチャを行う"
  }, {
    "label": "B",
    "text": "DNSキャッシュをクリアする"
  }, {
    "label": "C",
    "text": "NetworkManagerをコマンドラインから操作する"
  }, {
    "label": "D",
    "text": "ネットワークの帯域幅を測定する"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["nmcliコマンドの用途として誤ってい"],
  "answerHints": ["パケットキャプチャ"],
  "answerTexts": ["パケットキャプチャを行う"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 192,
  "source": "想定",
  "type": "single",
  "question": "ssコマンドで待ち受け中のTCPポートを表示するオプションの組み合わせはどれか。",
  "choices": [{
    "label": "A",
    "text": "-ulnp"
  }, {
    "label": "B",
    "text": "-tlnp"
  }, {
    "label": "C",
    "text": "-axnp"
  }, {
    "label": "D",
    "text": "-alnp"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ssコマンド"],
  "answerHints": ["-tlnp"],
  "answerTexts": ["-tlnp"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 193,
  "source": "想定",
  "type": "single",
  "question": "IPアドレスとサブネットマスクの組み合わせ192.168.1.0/24において、ホスト部のビット数はいくつか。",
  "choices": [{
    "label": "A",
    "text": "32ビット"
  }, {
    "label": "B",
    "text": "8ビット"
  }, {
    "label": "C",
    "text": "24ビット"
  }, {
    "label": "D",
    "text": "16ビット"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPアドレス"],
  "answerHints": ["8"],
  "answerTexts": ["8ビット"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 194,
  "source": "想定",
  "type": "single",
  "question": "/etc/hostsファイルの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ホスト名とIPアドレスの静的な対応を定義する"
  }, {
    "label": "B",
    "text": "ファイアウォールのルールを定義する"
  }, {
    "label": "C",
    "text": "DNSサーバーのアドレスを設定する"
  }, {
    "label": "D",
    "text": "ネットワークインターフェースを設定する"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/hosts"],
  "answerHints": ["ホスト"],
  "answerTexts": ["ホスト名とIPアドレスの静的な対応を定義する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 195,
  "source": "想定",
  "type": "single",
  "question": "ipコマンドでネットワークインターフェースの情報を表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "ip config all"
  }, {
    "label": "B",
    "text": "ip net show"
  }, {
    "label": "C",
    "text": "ip interface list"
  }, {
    "label": "D",
    "text": "ip addr show"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ipコマンドで"],
  "answerHints": ["ip addr"],
  "answerTexts": ["ip addr show"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 196,
  "source": "想定",
  "type": "single",
  "question": "nmcliコマンドの用途として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "DNSキャッシュをクリアする"
  }, {
    "label": "B",
    "text": "ネットワークの帯域幅を測定する"
  }, {
    "label": "C",
    "text": "パケットキャプチャを行う"
  }, {
    "label": "D",
    "text": "NetworkManagerをコマンドラインから操作する"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["nmcliコマンドの用途として誤ってい"],
  "answerHints": ["DNS"],
  "answerTexts": ["DNSキャッシュをクリアする"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 197,
  "source": "想定",
  "type": "single",
  "question": "/etc/resolv.confの役割として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ネットワークインターフェースの設定"
  }, {
    "label": "B",
    "text": "DNSリゾルバの設定（参照するDNSサーバーの指定）"
  }, {
    "label": "C",
    "text": "ルーティングテーブルの設定"
  }, {
    "label": "D",
    "text": "ホスト名とIPアドレスの静的マッピング"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/resolv.confの役割として正しいも"],
  "answerHints": ["DNS"],
  "answerTexts": ["DNSリゾルバの設定（参照するDNSサーバーの指定）"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 198,
  "source": "想定",
  "type": "single",
  "question": "TCPの3ウェイハンドシェイクの正しい順序はどれか。",
  "choices": [{
    "label": "A",
    "text": "ACK → SYN → SYN-ACK"
  }, {
    "label": "B",
    "text": "SYN → ACK → SYN-ACK"
  }, {
    "label": "C",
    "text": "SYN → SYN-ACK → ACK"
  }, {
    "label": "D",
    "text": "SYN-ACK → SYN → ACK"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["TCPの"],
  "answerHints": ["SYN → SYN"],
  "answerTexts": ["SYN → SYN-ACK → ACK"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 199,
  "source": "想定",
  "type": "single",
  "question": "TCPの3ウェイハンドシェイクの正しい順序はどれか。",
  "choices": [{
    "label": "A",
    "text": "SYN → ACK → SYN-ACK"
  }, {
    "label": "B",
    "text": "SYN → SYN-ACK → ACK"
  }, {
    "label": "C",
    "text": "SYN-ACK → SYN → ACK"
  }, {
    "label": "D",
    "text": "ACK → SYN → SYN-ACK"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["TCPの"],
  "answerHints": ["SYN → SYN"],
  "answerTexts": ["SYN → SYN-ACK → ACK"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 200,
  "source": "想定",
  "type": "single",
  "question": "nmcliコマンドの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ネットワークの帯域幅を測定する"
  }, {
    "label": "B",
    "text": "DNSキャッシュをクリアする"
  }, {
    "label": "C",
    "text": "NetworkManagerをコマンドラインから操作する"
  }, {
    "label": "D",
    "text": "パケットキャプチャを行う"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["nmcliコマンドの用途として正しいも"],
  "answerHints": ["NetworkManager"],
  "answerTexts": ["NetworkManagerをコマンドラインから操作する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 201,
  "source": "想定",
  "type": "single",
  "question": "/etc/hostsファイルの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ファイアウォールのルールを定義する"
  }, {
    "label": "B",
    "text": "DNSサーバーのアドレスを設定する"
  }, {
    "label": "C",
    "text": "ネットワークインターフェースを設定する"
  }, {
    "label": "D",
    "text": "ホスト名とIPアドレスの静的な対応を定義する"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/hosts"],
  "answerHints": ["ホスト"],
  "answerTexts": ["ホスト名とIPアドレスの静的な対応を定義する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 202,
  "source": "想定",
  "type": "single",
  "question": "ipコマンドでネットワークインターフェースの情報を表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "ip config all"
  }, {
    "label": "B",
    "text": "ip interface list"
  }, {
    "label": "C",
    "text": "ip net show"
  }, {
    "label": "D",
    "text": "ip addr show"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ipコマンドで"],
  "answerHints": ["ip addr"],
  "answerTexts": ["ip addr show"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 203,
  "source": "想定",
  "type": "single",
  "question": "nmcliコマンドの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "DNSキャッシュをクリアする"
  }, {
    "label": "B",
    "text": "NetworkManagerをコマンドラインから操作する"
  }, {
    "label": "C",
    "text": "ネットワークの帯域幅を測定する"
  }, {
    "label": "D",
    "text": "パケットキャプチャを行う"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["nmcliコマンドの用途として正しいも"],
  "answerHints": ["NetworkManager"],
  "answerTexts": ["NetworkManagerをコマンドラインから操作する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 204,
  "source": "想定",
  "type": "single",
  "question": "デフォルトゲートウェイを設定するipコマンドの記述として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ip gateway set 192.168.1.1"
  }, {
    "label": "B",
    "text": "ip default-route 192.168.1.1"
  }, {
    "label": "C",
    "text": "ip route add default via 192.168.1.1"
  }, {
    "label": "D",
    "text": "ip net gateway 192.168.1.1"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["デフォルトゲートウェイを設定するipコマンドの記述として誤ってい"],
  "answerHints": ["ip default"],
  "answerTexts": ["ip default-route 192.168.1.1"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 205,
  "source": "想定",
  "type": "single",
  "question": "nmcliコマンドの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "DNSキャッシュをクリアする"
  }, {
    "label": "B",
    "text": "ネットワークの帯域幅を測定する"
  }, {
    "label": "C",
    "text": "パケットキャプチャを行う"
  }, {
    "label": "D",
    "text": "NetworkManagerをコマンドラインから操作する"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["nmcliコマンドの用途として正しいも"],
  "answerHints": ["NetworkManager"],
  "answerTexts": ["NetworkManagerをコマンドラインから操作する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 206,
  "source": "想定",
  "type": "single",
  "question": "ipコマンドでネットワークインターフェースの情報を表示する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "ip interface list"
  }, {
    "label": "B",
    "text": "ip config all"
  }, {
    "label": "C",
    "text": "ip addr show"
  }, {
    "label": "D",
    "text": "ip net show"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ipコマンドで"],
  "answerHints": ["ip addr"],
  "answerTexts": ["ip addr show"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 207,
  "source": "想定",
  "type": "single",
  "question": "ssコマンドで待ち受け中のTCPポートを表示するオプションの組み合わせはどれか。",
  "choices": [{
    "label": "A",
    "text": "-ulnp"
  }, {
    "label": "B",
    "text": "-alnp"
  }, {
    "label": "C",
    "text": "-tlnp"
  }, {
    "label": "D",
    "text": "-axnp"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ssコマンド"],
  "answerHints": ["-tlnp"],
  "answerTexts": ["-tlnp"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 208,
  "source": "想定",
  "type": "single",
  "question": "ポート番号443が使用するプロトコルはどれか。",
  "choices": [{
    "label": "A",
    "text": "HTTP"
  }, {
    "label": "B",
    "text": "HTTPS"
  }, {
    "label": "C",
    "text": "FTP"
  }, {
    "label": "D",
    "text": "SSH"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ポート"],
  "answerHints": ["HTTPS"],
  "answerTexts": ["HTTPS"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 209,
  "source": "想定",
  "type": "single",
  "question": "/etc/resolv.confの役割として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ルーティングテーブルの設定"
  }, {
    "label": "B",
    "text": "DNSリゾルバの設定（参照するDNSサーバーの指定）"
  }, {
    "label": "C",
    "text": "ネットワークインターフェースの設定"
  }, {
    "label": "D",
    "text": "ホスト名とIPアドレスの静的マッピング"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/resolv.confの役割として正しいも"],
  "answerHints": ["DNS"],
  "answerTexts": ["DNSリゾルバの設定（参照するDNSサーバーの指定）"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 210,
  "source": "想定",
  "type": "single",
  "question": "ポート番号443が使用するプロトコルはどれか。",
  "choices": [{
    "label": "A",
    "text": "FTP"
  }, {
    "label": "B",
    "text": "HTTPS"
  }, {
    "label": "C",
    "text": "HTTP"
  }, {
    "label": "D",
    "text": "SSH"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ポート"],
  "answerHints": ["HTTPS"],
  "answerTexts": ["HTTPS"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 211,
  "source": "想定",
  "type": "single",
  "question": "デフォルトゲートウェイを設定するipコマンドの記述として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ip gateway set 192.168.1.1"
  }, {
    "label": "B",
    "text": "ip route add default via 192.168.1.1"
  }, {
    "label": "C",
    "text": "ip default-route 192.168.1.1"
  }, {
    "label": "D",
    "text": "ip net gateway 192.168.1.1"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["デフォルトゲートウェイを設定するipコマンドの記述として正しいも"],
  "answerHints": ["ip route"],
  "answerTexts": ["ip route add default via 192.168.1.1"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 212,
  "source": "想定",
  "type": "single",
  "question": "ssコマンドで待ち受け中のTCPポートを表示するオプションの組み合わせはどれか。",
  "choices": [{
    "label": "A",
    "text": "-axnp"
  }, {
    "label": "B",
    "text": "-ulnp"
  }, {
    "label": "C",
    "text": "-tlnp"
  }, {
    "label": "D",
    "text": "-alnp"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ssコマンド"],
  "answerHints": ["-tlnp"],
  "answerTexts": ["-tlnp"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 213,
  "source": "想定",
  "type": "single",
  "question": "/etc/resolv.confの役割として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "DNSリゾルバの設定（参照するDNSサーバーの指定）"
  }, {
    "label": "B",
    "text": "ネットワークインターフェースの設定"
  }, {
    "label": "C",
    "text": "ルーティングテーブルの設定"
  }, {
    "label": "D",
    "text": "ホスト名とIPアドレスの静的マッピング"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["/etc/resolv.confの役割として正しいも"],
  "answerHints": ["DNS"],
  "answerTexts": ["DNSリゾルバの設定（参照するDNSサーバーの指定）"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 214,
  "source": "想定",
  "type": "single",
  "question": "nmcliコマンドの用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "NetworkManagerをコマンドラインから操作する"
  }, {
    "label": "B",
    "text": "ネットワークの帯域幅を測定する"
  }, {
    "label": "C",
    "text": "DNSキャッシュをクリアする"
  }, {
    "label": "D",
    "text": "パケットキャプチャを行う"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["nmcliコマンドの用途として正しいも"],
  "answerHints": ["NetworkManager"],
  "answerTexts": ["NetworkManagerをコマンドラインから操作する"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 215,
  "source": "想定",
  "type": "single",
  "question": "IPアドレスとサブネットマスクの組み合わせ192.168.1.0/24において、ホスト部のビット数はいくつか。",
  "choices": [{
    "label": "A",
    "text": "16ビット"
  }, {
    "label": "B",
    "text": "32ビット"
  }, {
    "label": "C",
    "text": "24ビット"
  }, {
    "label": "D",
    "text": "8ビット"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPアドレス"],
  "answerHints": ["8"],
  "answerTexts": ["8ビット"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 216,
  "source": "想定",
  "type": "single",
  "question": "ssコマンドで待ち受け中のTCPポートを表示するオプションの組み合わせはどれか。",
  "choices": [{
    "label": "A",
    "text": "-tlnp"
  }, {
    "label": "B",
    "text": "-ulnp"
  }, {
    "label": "C",
    "text": "-axnp"
  }, {
    "label": "D",
    "text": "-alnp"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ssコマンド"],
  "answerHints": ["-tlnp"],
  "answerTexts": ["-tlnp"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 217,
  "source": "想定",
  "type": "single",
  "question": "ポート番号443が使用するプロトコルはどれか。",
  "choices": [{
    "label": "A",
    "text": "FTP"
  }, {
    "label": "B",
    "text": "HTTP"
  }, {
    "label": "C",
    "text": "HTTPS"
  }, {
    "label": "D",
    "text": "SSH"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ポート"],
  "answerHints": ["HTTPS"],
  "answerTexts": ["HTTPS"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 218,
  "source": "想定",
  "type": "single",
  "question": "IPアドレスとサブネットマスクの組み合わせ192.168.1.0/24において、ホスト部のビット数はいくつか。",
  "choices": [{
    "label": "A",
    "text": "24ビット"
  }, {
    "label": "B",
    "text": "8ビット"
  }, {
    "label": "C",
    "text": "32ビット"
  }, {
    "label": "D",
    "text": "16ビット"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["IPアドレス"],
  "answerHints": ["8"],
  "answerTexts": ["8ビット"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 219,
  "source": "想定",
  "type": "single",
  "question": "ポート番号443が使用するプロトコルはどれか。",
  "choices": [{
    "label": "A",
    "text": "HTTPS"
  }, {
    "label": "B",
    "text": "SSH"
  }, {
    "label": "C",
    "text": "HTTP"
  }, {
    "label": "D",
    "text": "FTP"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ポート"],
  "answerHints": ["HTTPS"],
  "answerTexts": ["HTTPS"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 220,
  "source": "想定",
  "type": "single",
  "question": "デフォルトゲートウェイを設定するipコマンドの記述として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ip gateway set 192.168.1.1"
  }, {
    "label": "B",
    "text": "ip route add default via 192.168.1.1"
  }, {
    "label": "C",
    "text": "ip default-route 192.168.1.1"
  }, {
    "label": "D",
    "text": "ip net gateway 192.168.1.1"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["デフォルトゲートウェイを設定するipコマンドの記述として正しいも"],
  "answerHints": ["ip route"],
  "answerTexts": ["ip route add default via 192.168.1.1"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 221,
  "source": "想定",
  "type": "single",
  "question": "ssコマンドで待ち受け中のTCPポートを表示するオプションの組み合わせはどれか。",
  "choices": [{
    "label": "A",
    "text": "-axnp"
  }, {
    "label": "B",
    "text": "-tlnp"
  }, {
    "label": "C",
    "text": "-ulnp"
  }, {
    "label": "D",
    "text": "-alnp"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ssコマンド"],
  "answerHints": ["-tlnp"],
  "answerTexts": ["-tlnp"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 222,
  "source": "想定",
  "type": "single",
  "question": "ポート番号443が使用するプロトコルはどれか。",
  "choices": [{
    "label": "A",
    "text": "SSH"
  }, {
    "label": "B",
    "text": "HTTP"
  }, {
    "label": "C",
    "text": "HTTPS"
  }, {
    "label": "D",
    "text": "FTP"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ポート"],
  "answerHints": ["HTTPS"],
  "answerTexts": ["HTTPS"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 223,
  "source": "想定",
  "type": "single",
  "question": "デフォルトゲートウェイを設定するipコマンドの記述として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ip gateway set 192.168.1.1"
  }, {
    "label": "B",
    "text": "ip net gateway 192.168.1.1"
  }, {
    "label": "C",
    "text": "ip route add default via 192.168.1.1"
  }, {
    "label": "D",
    "text": "ip default-route 192.168.1.1"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["デフォルトゲートウェイを設定するipコマンドの記述として正しいも"],
  "answerHints": ["ip route"],
  "answerTexts": ["ip route add default via 192.168.1.1"],
  "chap": "第11章 ネットワークの基礎"
}, {
  "id": 224,
  "source": "模試102",
  "type": "multi",
  "question": "次のような sudo 設定の抜粋があるとします:\njane ANY=NOPASSWD: /bin/kill, /bin/id, PASSWD: /sbin/fdisk\n次の文のうち正しいものはどれですか?(3つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "ジェーンはパスワードを指定した後でのみ /bin/id を実行できます。"
  }, {
    "label": "B",
    "text": "ジェーンは、root のパスワードを指定した後、/sbin/fdisk を実行できます。"
  }, {
    "label": "C",
    "text": "ジェーンはパスワードを指定した後、/sbin/fdisk を実行できます。"
  }, {
    "label": "D",
    "text": "ジェーンはパスワードを指定せずに /bin/kill を実行できます。"
  }, {
    "label": "E",
    "text": "ジェーンはパスワードを指定せずに /bin/id を実行できます。"
  }],
  "answer": ["C", "D", "E"],
  "selectCount": 3,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のような"],
  "answerHints": ["ジェーンはパスワードを指定した後、", "ジェーンはパスワードを指定せずに", "ジェーンはパスワードを指定せずに"],
  "answerTexts": ["ジェーンはパスワードを指定した後、/sbin/fdisk を実行できます。", "ジェーンはパスワードを指定せずに /bin/kill を実行できます。", "ジェーンはパスワードを指定せずに /bin/id を実行できます。"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 225,
  "source": "模試102",
  "type": "single",
  "question": "SSH クライアントのデフォルトオプションが含まれている構成ファイルはどれですか?",
  "choices": [{
    "label": "A",
    "text": "/etc/ssh/sshd_config"
  }, {
    "label": "B",
    "text": "/etc/ssh/ssh"
  }, {
    "label": "C",
    "text": "/etc/ssh/ssh_config"
  }, {
    "label": "D",
    "text": "/etc/ssh/client"
  }, {
    "label": "E",
    "text": "/etc/ssh/ssh_client"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH クライアント"],
  "answerHints": ["/etc/ssh/ssh_config"],
  "answerTexts": ["/etc/ssh/ssh_config"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 226,
  "source": "模試102",
  "type": "single",
  "question": "次のコマンドのうち、TCP ポートを開いたプロセスの PID を識別できるのはどれですか?",
  "choices": [{
    "label": "A",
    "text": "ptrace"
  }, {
    "label": "B",
    "text": "strace"
  }, {
    "label": "C",
    "text": "debug"
  }, {
    "label": "D",
    "text": "lsof"
  }, {
    "label": "E",
    "text": "nessus"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、TCP"],
  "answerHints": ["lsof"],
  "answerTexts": ["lsof"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 227,
  "source": "模試102",
  "type": "single",
  "question": "システムの構成に応じて、このホストで実行されているネットワークサービスを有効または無効にするために使用できるのは次のファイルのどれですか。",
  "choices": [{
    "label": "A",
    "text": "/etc/profile"
  }, {
    "label": "B",
    "text": "/etc/xinetd.conf"
  }, {
    "label": "C",
    "text": "/etc/ports"
  }, {
    "label": "D",
    "text": "/etc/services"
  }, {
    "label": "E",
    "text": "/etc/host.conf"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["システムの構成に"],
  "answerHints": ["/etc/xinetd"],
  "answerTexts": ["/etc/xinetd.conf"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 228,
  "source": "模試102",
  "type": "single",
  "question": "SSH を使用してリモートマシンにログインするときに自動認証に使用される既存の SSH キーをプリロードして管理するコマンドはどれですか。",
  "choices": [{
    "label": "A",
    "text": "sshd"
  }, {
    "label": "B",
    "text": "ssh-keyring"
  }, {
    "label": "C",
    "text": "ssh-keygen"
  }, {
    "label": "D",
    "text": "ssh-pki"
  }, {
    "label": "E",
    "text": "ssh-agent"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH を"],
  "answerHints": ["ssh-agent"],
  "answerTexts": ["ssh-agent"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 229,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\nssh コマンドのどのパラメータが、ログイン試行に使用される秘密鍵の場所を指定しますか?(値やパラメータを指定せずにオプション名のみを指定します。)",
  "choices": [],
  "answer": ["-i"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\nssh コマンド"],
  "answerHints": ["-i"],
  "answerTexts": ["-i"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 230,
  "source": "模試102",
  "type": "single",
  "question": "ユーザーが対話型ログインセッションを取得できないようにする手順はどれですか。",
  "choices": [{
    "label": "A",
    "text": "ユーザーの UID を 0 に設定します。"
  }, {
    "label": "B",
    "text": "ユーザー名を指定して chsh -s /bin/false コマンドを実行します。"
  }, {
    "label": "C",
    "text": "グループスタッフからユーザーを削除します。"
  }, {
    "label": "D",
    "text": "ユーザーを /etc/noaccess に追加します。"
  }, {
    "label": "E",
    "text": "ユーザーのホームディレクトリに .nologin ファイルを作成します。"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ユーザーが対話型"],
  "answerHints": ["ユーザー名を"],
  "answerTexts": ["ユーザー名を指定して chsh -s /bin/false コマンドを実行します。"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 231,
  "source": "模試102",
  "type": "fill",
  "question": "空白を埋めてください。\nxinetd サービスの設定ファイルはどのディレクトリに保存されますか?(ディレクトリへのフルパスを指定します。)",
  "choices": [],
  "answer": ["/etc/xinetd.d/"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空白を埋めてください。\nxinetd"],
  "answerHints": ["/etc/xinetd.d/"],
  "answerTexts": ["/etc/xinetd.d/"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 232,
  "source": "模試102",
  "type": "multi",
  "question": "公開 SSH キーと秘密 SSH キーに関して正しいのはどれですか?(2つ選択してください。)",
  "choices": [{
    "label": "A",
    "text": "各ユーザーアカウントには、そのアカウントにログインするために使用できるキーペアが1つだけあります。"
  }, {
    "label": "B",
    "text": "秘密鍵は誰にも明かしてはいけません。"
  }, {
    "label": "C",
    "text": "同じ秘密鍵に対して複数の異なる公開鍵が生成される場合があります。"
  }, {
    "label": "D",
    "text": "秘密鍵の機密性を維持するために、SSH キーペアはその所有者によって作成される必要があります。"
  }, {
    "label": "E",
    "text": "リモートログインを許可するには、ユーザーの秘密鍵をリモートサーバーにコピーする必要があります。"
  }],
  "answer": ["B", "D"],
  "selectCount": 2,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["公開"],
  "answerHints": ["秘密鍵は", "秘密鍵の"],
  "answerTexts": ["秘密鍵は誰にも明かしてはいけません。", "秘密鍵の機密性を維持するために、SSH キーペアはその所有者によって作成される必要があります。"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 233,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\nどのファイルが存在すると、ルート以外のすべてのユーザーがシステムにログインできなくなるのでしょうか?(パスを含むファイルの完全な名前を指定してください。)",
  "choices": [],
  "answer": ["/etc/nologin"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\nどの"],
  "answerHints": ["/etc/nologin"],
  "answerTexts": ["/etc/nologin"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 234,
  "source": "模試102",
  "type": "single",
  "question": "TCP ラッパーの目的は何ですか?",
  "choices": [{
    "label": "A",
    "text": "TCP サービスで使用される帯域幅を管理および調整します。"
  }, {
    "label": "B",
    "text": "ネットワークサービスを TCP ポートにバインドします。"
  }, {
    "label": "C",
    "text": "TCP メッセージを IP パケットにカプセル化します。"
  }, {
    "label": "D",
    "text": "プレーンテキスト TCP サービスに SSL サポートを追加します。"
  }, {
    "label": "E",
    "text": "ネットワークサービスへのアクセスを制限します。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["TCP ラッパー"],
  "answerHints": ["ネットワークサービスへの"],
  "answerTexts": ["ネットワークサービスへのアクセスを制限します。"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 235,
  "source": "模試102",
  "type": "single",
  "question": "ユーザーが使用できるメモリの量を制限するために使用できるコマンドはどれですか?",
  "choices": [{
    "label": "A",
    "text": "umask"
  }, {
    "label": "B",
    "text": "usermod"
  }, {
    "label": "C",
    "text": "passwd"
  }, {
    "label": "D",
    "text": "ulimit"
  }, {
    "label": "E",
    "text": "chage"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ユーザーが使用できる"],
  "answerHints": ["ulimit"],
  "answerTexts": ["ulimit"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 236,
  "source": "模試102",
  "type": "single",
  "question": "プログラムがクラッシュしたときにユーザー用に作成されるコアファイルのサイズに制限を設定するために使用されるコマンドはどれですか。",
  "choices": [{
    "label": "A",
    "text": "core"
  }, {
    "label": "B",
    "text": "edquota"
  }, {
    "label": "C",
    "text": "quota"
  }, {
    "label": "D",
    "text": "ulimit"
  }, {
    "label": "E",
    "text": "ktrace"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["プログラム"],
  "answerHints": ["ulimit"],
  "answerTexts": ["ulimit"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 237,
  "source": "模試102",
  "type": "single",
  "question": "特定のホストにサービスへのアクセスを許可するように TCP ラッパー構成を編集した後、これらの変更はいつ有効になりますか?",
  "choices": [{
    "label": "A",
    "text": "新しい構成は、それぞれのサービスを再起動した後に有効になります。"
  }, {
    "label": "B",
    "text": "新しい構成は、次回のシステム再起動時に有効になります。"
  }, {
    "label": "C",
    "text": "サービスへの最後に確立された接続が閉じられたときに、新しい構成が有効になります。"
  }, {
    "label": "D",
    "text": "新しい設定は、tcpd サービスを再起動した後に有効になります。"
  }, {
    "label": "E",
    "text": "新しい構成は、すべての新しい接続に対して直ちに有効になります。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["特定のホスト"],
  "answerHints": ["新しい構成は、すべての"],
  "answerTexts": ["新しい構成は、すべての新しい接続に対して直ちに有効になります。"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 238,
  "source": "模試102",
  "type": "single",
  "question": "次のコマンドのうち、SetUID ビットが設定されている、ルートが所有するすべてのファイルを検索するものはどれですか。",
  "choices": [{
    "label": "A",
    "text": "find / -user root -perm -4000"
  }, {
    "label": "B",
    "text": "find / -user 0 -mode +s"
  }, {
    "label": "C",
    "text": "find / -owner root -setuid"
  }, {
    "label": "D",
    "text": "find / -owner 0 -permbits 0x100000000"
  }, {
    "label": "E",
    "text": "find / --filter uid=1 --filter pers=u+s"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["次のコマンドのうち、SetUID"],
  "answerHints": ["find / -user root"],
  "answerTexts": ["find / -user root -perm -4000"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 239,
  "source": "模試102",
  "type": "single",
  "question": "SSH ホストキーの目的は何ですか?",
  "choices": [{
    "label": "A",
    "text": "クライアントのホストを識別するために、SSH クライアントはユーザーキーに加えてこれを送信する必要があります。"
  }, {
    "label": "B",
    "text": "すべてのユーザー SSH キーに署名する必要があるルートキーです。"
  }, {
    "label": "C",
    "text": "接続する SSH クライアントにサーバーの ID 情報を提供します。"
  }, {
    "label": "D",
    "text": "キーのホストからリモートマシンにログインするすべてのユーザーを認証します。"
  }, {
    "label": "E",
    "text": "cron、syslog、バックアップジョブなどのシステムサービスによって、リモートホストに自動的に接続するために使用されます。"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH ホストキー"],
  "answerHints": ["接続する"],
  "answerTexts": ["接続する SSH クライアントにサーバーの ID 情報を提供します。"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 240,
  "source": "模試102",
  "type": "fill",
  "question": "空欄を埋めてください。\n実行中の ssh-agent インスタンスに OpenSSH 秘密鍵を追加するにはどのコマンドを使用しますか?(パスなしでコマンド名のみを指定します。)",
  "choices": [],
  "answer": ["ssh-add"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["空欄を埋めてください。\n実行中の"],
  "answerHints": ["ssh-add"],
  "answerTexts": ["ssh-add"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 241,
  "source": "模試102",
  "type": "single",
  "question": "chage コマンドを使用すると、ユーザーアカウントに関連するどのような情報が変更されますか?",
  "choices": [{
    "label": "A",
    "text": "新しいファイルのデフォルトの所有権"
  }, {
    "label": "B",
    "text": "グループメンバーシップ"
  }, {
    "label": "C",
    "text": "ユーザーが利用できるコマンドのセット"
  }, {
    "label": "D",
    "text": "パスワードの有効期限情報"
  }, {
    "label": "E",
    "text": "新しいファイルのデフォルトの権限"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["chage"],
  "answerHints": ["パスワード"],
  "answerTexts": ["パスワードの有効期限情報"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 242,
  "source": "模試102",
  "type": "single",
  "question": "ssh は SSH エージェントと対話するためにどのメカニズムを使用しますか?",
  "choices": [{
    "label": "A",
    "text": "システム全体の SSH エージェントによって使用されるポート 2222 に接続します。"
  }, {
    "label": "B",
    "text": "固定ソケット .ssh-agent/ipc を使用します。"
  }, {
    "label": "C",
    "text": "ssh を ssh-agent の呼び出しに置き換えてエイリアスを作成します。"
  }, {
    "label": "D",
    "text": "各 ssh 呼び出しに対して ssh-agent を子プロセスとして起動します。"
  }, {
    "label": "E",
    "text": "SSH_AUTH_SOCK などの環境変数を評価します。"
  }],
  "answer": ["E"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ssh は"],
  "answerHints": ["SSH_AUTH_SOCK"],
  "answerTexts": ["SSH_AUTH_SOCK などの環境変数を評価します。"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 243,
  "source": "想定",
  "type": "single",
  "question": "findコマンドでSUIDが設定されたファイルを検索する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "find / -perm -2000"
  }, {
    "label": "B",
    "text": "find / -perm -0777"
  }, {
    "label": "C",
    "text": "find / -perm -4000"
  }, {
    "label": "D",
    "text": "find / -perm -1000"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["find"],
  "answerHints": ["find / -perm -4000"],
  "answerTexts": ["find / -perm -4000"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 244,
  "source": "想定",
  "type": "single",
  "question": "sshd_configでrootのSSHログインを禁止する設定はどれか。",
  "choices": [{
    "label": "A",
    "text": "DenyRoot yes"
  }, {
    "label": "B",
    "text": "AllowRoot false"
  }, {
    "label": "C",
    "text": "PermitRootLogin no"
  }, {
    "label": "D",
    "text": "RootLogin disable"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sshd_config"],
  "answerHints": ["PermitRootLogin"],
  "answerTexts": ["PermitRootLogin no"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 245,
  "source": "想定",
  "type": "single",
  "question": "iptablesでINPUTチェインのデフォルトポリシーをDROPに設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "iptables -I INPUT DROP"
  }, {
    "label": "B",
    "text": "iptables -P INPUT DROP"
  }, {
    "label": "C",
    "text": "iptables -D INPUT DROP"
  }, {
    "label": "D",
    "text": "iptables -A INPUT DROP"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["iptables"],
  "answerHints": ["iptables -P"],
  "answerTexts": ["iptables -P INPUT DROP"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 246,
  "source": "想定",
  "type": "single",
  "question": "GPG（GnuPG）の用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ファイルシステムの暗号化"
  }, {
    "label": "B",
    "text": "ネットワークトラフィックの暗号化"
  }, {
    "label": "C",
    "text": "パスワードのハッシュ化"
  }, {
    "label": "D",
    "text": "データの暗号化とデジタル署名"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["GPG（GnuPG）の用途として正しいも"],
  "answerHints": ["データ"],
  "answerTexts": ["データの暗号化とデジタル署名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 247,
  "source": "想定",
  "type": "single",
  "question": "passwdコマンドでユーザーアカウントをロックするオプションはどれか。",
  "choices": [{
    "label": "A",
    "text": "-e"
  }, {
    "label": "B",
    "text": "-u"
  }, {
    "label": "C",
    "text": "-l"
  }, {
    "label": "D",
    "text": "-d"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["passwd"],
  "answerHints": ["-l"],
  "answerTexts": ["-l"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 248,
  "source": "想定",
  "type": "single",
  "question": "iptablesでINPUTチェインのデフォルトポリシーをDROPに設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "iptables -D INPUT DROP"
  }, {
    "label": "B",
    "text": "iptables -P INPUT DROP"
  }, {
    "label": "C",
    "text": "iptables -I INPUT DROP"
  }, {
    "label": "D",
    "text": "iptables -A INPUT DROP"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["iptables"],
  "answerHints": ["iptables -P"],
  "answerTexts": ["iptables -P INPUT DROP"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 249,
  "source": "想定",
  "type": "single",
  "question": "ファイルの拡張属性でイミュータブル（変更不可）に設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "setfacl -m u::--- ファイル名"
  }, {
    "label": "B",
    "text": "chown root ファイル名"
  }, {
    "label": "C",
    "text": "chattr +i ファイル名"
  }, {
    "label": "D",
    "text": "chmod 000 ファイル名"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ファイルの"],
  "answerHints": ["chattr"],
  "answerTexts": ["chattr +i ファイル名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 250,
  "source": "想定",
  "type": "single",
  "question": "suコマンドとsudoコマンドの違いとして正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "sudoはユーザーを切り替え、suは管理者権限でコマンドを実行する"
  }, {
    "label": "B",
    "text": "suとsudoは完全に同じ機能を持つ"
  }, {
    "label": "C",
    "text": "suはリモート接続用、sudoはローカル接続用のコマンドである"
  }, {
    "label": "D",
    "text": "suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["su"],
  "answerHints": ["suはユーザー"],
  "answerTexts": ["suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 251,
  "source": "想定",
  "type": "single",
  "question": "ファイルの拡張属性でイミュータブル（変更不可）に設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "chmod 000 ファイル名"
  }, {
    "label": "B",
    "text": "chown root ファイル名"
  }, {
    "label": "C",
    "text": "chattr +i ファイル名"
  }, {
    "label": "D",
    "text": "setfacl -m u::--- ファイル名"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ファイルの"],
  "answerHints": ["chattr"],
  "answerTexts": ["chattr +i ファイル名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 252,
  "source": "想定",
  "type": "single",
  "question": "suコマンドとsudoコマンドの違いとして正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "suはリモート接続用、sudoはローカル接続用のコマンドである"
  }, {
    "label": "B",
    "text": "sudoはユーザーを切り替え、suは管理者権限でコマンドを実行する"
  }, {
    "label": "C",
    "text": "suとsudoは完全に同じ機能を持つ"
  }, {
    "label": "D",
    "text": "suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["su"],
  "answerHints": ["suはユーザー"],
  "answerTexts": ["suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 253,
  "source": "想定",
  "type": "single",
  "question": "findコマンドでSUIDが設定されたファイルを検索する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "find / -perm -1000"
  }, {
    "label": "B",
    "text": "find / -perm -2000"
  }, {
    "label": "C",
    "text": "find / -perm -4000"
  }, {
    "label": "D",
    "text": "find / -perm -0777"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["find"],
  "answerHints": ["find / -perm -4000"],
  "answerTexts": ["find / -perm -4000"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 254,
  "source": "想定",
  "type": "single",
  "question": "ファイルの拡張属性でイミュータブル（変更不可）に設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "chown root ファイル名"
  }, {
    "label": "B",
    "text": "chattr +i ファイル名"
  }, {
    "label": "C",
    "text": "chmod 000 ファイル名"
  }, {
    "label": "D",
    "text": "setfacl -m u::--- ファイル名"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ファイルの"],
  "answerHints": ["chattr"],
  "answerTexts": ["chattr +i ファイル名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 255,
  "source": "想定",
  "type": "single",
  "question": "GPG（GnuPG）の用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ネットワークトラフィックの暗号化"
  }, {
    "label": "B",
    "text": "パスワードのハッシュ化"
  }, {
    "label": "C",
    "text": "データの暗号化とデジタル署名"
  }, {
    "label": "D",
    "text": "ファイルシステムの暗号化"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["GPG（GnuPG）の用途として正しいも"],
  "answerHints": ["データ"],
  "answerTexts": ["データの暗号化とデジタル署名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 256,
  "source": "想定",
  "type": "single",
  "question": "SSH公開鍵認証でクライアントの公開鍵を配置するサーバー側のファイルはどれか。",
  "choices": [{
    "label": "A",
    "text": "~/.ssh/id_rsa.pub"
  }, {
    "label": "B",
    "text": "~/.ssh/known_hosts"
  }, {
    "label": "C",
    "text": "~/.ssh/authorized_keys"
  }, {
    "label": "D",
    "text": "/etc/ssh/ssh_config"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH公開鍵認証で"],
  "answerHints": ["~/.ssh/authorized_keys"],
  "answerTexts": ["~/.ssh/authorized_keys"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 257,
  "source": "想定",
  "type": "single",
  "question": "findコマンドでSUIDが設定されたファイルを検索する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "find / -perm -0777"
  }, {
    "label": "B",
    "text": "find / -perm -4000"
  }, {
    "label": "C",
    "text": "find / -perm -1000"
  }, {
    "label": "D",
    "text": "find / -perm -2000"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["find"],
  "answerHints": ["find / -perm -4000"],
  "answerTexts": ["find / -perm -4000"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 258,
  "source": "想定",
  "type": "single",
  "question": "sshd_configでrootのSSHログインを禁止する設定はどれか。",
  "choices": [{
    "label": "A",
    "text": "PermitRootLogin no"
  }, {
    "label": "B",
    "text": "DenyRoot yes"
  }, {
    "label": "C",
    "text": "AllowRoot false"
  }, {
    "label": "D",
    "text": "RootLogin disable"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sshd_config"],
  "answerHints": ["PermitRootLogin"],
  "answerTexts": ["PermitRootLogin no"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 259,
  "source": "想定",
  "type": "single",
  "question": "passwdコマンドでユーザーアカウントをロックするオプションはどれか。",
  "choices": [{
    "label": "A",
    "text": "-d"
  }, {
    "label": "B",
    "text": "-u"
  }, {
    "label": "C",
    "text": "-l"
  }, {
    "label": "D",
    "text": "-e"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["passwd"],
  "answerHints": ["-l"],
  "answerTexts": ["-l"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 260,
  "source": "想定",
  "type": "single",
  "question": "sshd_configでrootのSSHログインを禁止する設定はどれか。",
  "choices": [{
    "label": "A",
    "text": "PermitRootLogin no"
  }, {
    "label": "B",
    "text": "AllowRoot false"
  }, {
    "label": "C",
    "text": "RootLogin disable"
  }, {
    "label": "D",
    "text": "DenyRoot yes"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sshd_config"],
  "answerHints": ["PermitRootLogin"],
  "answerTexts": ["PermitRootLogin no"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 261,
  "source": "想定",
  "type": "single",
  "question": "SSH公開鍵認証でクライアントの公開鍵を配置するサーバー側のファイルはどれか。",
  "choices": [{
    "label": "A",
    "text": "~/.ssh/id_rsa.pub"
  }, {
    "label": "B",
    "text": "/etc/ssh/ssh_config"
  }, {
    "label": "C",
    "text": "~/.ssh/authorized_keys"
  }, {
    "label": "D",
    "text": "~/.ssh/known_hosts"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH公開鍵認証で"],
  "answerHints": ["~/.ssh/authorized_keys"],
  "answerTexts": ["~/.ssh/authorized_keys"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 262,
  "source": "想定",
  "type": "single",
  "question": "iptablesでINPUTチェインのデフォルトポリシーをDROPに設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "iptables -D INPUT DROP"
  }, {
    "label": "B",
    "text": "iptables -I INPUT DROP"
  }, {
    "label": "C",
    "text": "iptables -P INPUT DROP"
  }, {
    "label": "D",
    "text": "iptables -A INPUT DROP"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["iptables"],
  "answerHints": ["iptables -P"],
  "answerTexts": ["iptables -P INPUT DROP"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 263,
  "source": "想定",
  "type": "single",
  "question": "GPG（GnuPG）の用途として誤っているものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ファイルシステムの暗号化"
  }, {
    "label": "B",
    "text": "データの暗号化とデジタル署名"
  }, {
    "label": "C",
    "text": "パスワードのハッシュ化"
  }, {
    "label": "D",
    "text": "ネットワークトラフィックの暗号化"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["GPG（GnuPG）の用途として誤ってい"],
  "answerHints": ["パスワード"],
  "answerTexts": ["パスワードのハッシュ化"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 264,
  "source": "想定",
  "type": "single",
  "question": "ファイルの拡張属性でイミュータブル（変更不可）に設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "chown root ファイル名"
  }, {
    "label": "B",
    "text": "chattr +i ファイル名"
  }, {
    "label": "C",
    "text": "setfacl -m u::--- ファイル名"
  }, {
    "label": "D",
    "text": "chmod 000 ファイル名"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ファイルの"],
  "answerHints": ["chattr"],
  "answerTexts": ["chattr +i ファイル名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 265,
  "source": "想定",
  "type": "single",
  "question": "passwdコマンドでユーザーアカウントをロックするオプションはどれか。",
  "choices": [{
    "label": "A",
    "text": "-d"
  }, {
    "label": "B",
    "text": "-l"
  }, {
    "label": "C",
    "text": "-u"
  }, {
    "label": "D",
    "text": "-e"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["passwd"],
  "answerHints": ["-l"],
  "answerTexts": ["-l"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 266,
  "source": "想定",
  "type": "single",
  "question": "SSH公開鍵認証でクライアントの公開鍵を配置するサーバー側のファイルはどれか。",
  "choices": [{
    "label": "A",
    "text": "/etc/ssh/ssh_config"
  }, {
    "label": "B",
    "text": "~/.ssh/id_rsa.pub"
  }, {
    "label": "C",
    "text": "~/.ssh/authorized_keys"
  }, {
    "label": "D",
    "text": "~/.ssh/known_hosts"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH公開鍵認証で"],
  "answerHints": ["~/.ssh/authorized_keys"],
  "answerTexts": ["~/.ssh/authorized_keys"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 267,
  "source": "想定",
  "type": "single",
  "question": "SSH公開鍵認証でクライアントの公開鍵を配置するサーバー側のファイルはどれか。",
  "choices": [{
    "label": "A",
    "text": "/etc/ssh/ssh_config"
  }, {
    "label": "B",
    "text": "~/.ssh/known_hosts"
  }, {
    "label": "C",
    "text": "~/.ssh/authorized_keys"
  }, {
    "label": "D",
    "text": "~/.ssh/id_rsa.pub"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH公開鍵認証で"],
  "answerHints": ["~/.ssh/authorized_keys"],
  "answerTexts": ["~/.ssh/authorized_keys"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 268,
  "source": "想定",
  "type": "single",
  "question": "SSH公開鍵認証でクライアントの公開鍵を配置するサーバー側のファイルはどれか。",
  "choices": [{
    "label": "A",
    "text": "~/.ssh/authorized_keys"
  }, {
    "label": "B",
    "text": "~/.ssh/id_rsa.pub"
  }, {
    "label": "C",
    "text": "/etc/ssh/ssh_config"
  }, {
    "label": "D",
    "text": "~/.ssh/known_hosts"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH公開鍵認証で"],
  "answerHints": ["~/.ssh/authorized_keys"],
  "answerTexts": ["~/.ssh/authorized_keys"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 269,
  "source": "想定",
  "type": "single",
  "question": "suコマンドとsudoコマンドの違いとして正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "suとsudoは完全に同じ機能を持つ"
  }, {
    "label": "B",
    "text": "suはリモート接続用、sudoはローカル接続用のコマンドである"
  }, {
    "label": "C",
    "text": "suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"
  }, {
    "label": "D",
    "text": "sudoはユーザーを切り替え、suは管理者権限でコマンドを実行する"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["su"],
  "answerHints": ["suはユーザー"],
  "answerTexts": ["suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 270,
  "source": "想定",
  "type": "single",
  "question": "SSH公開鍵認証でクライアントの公開鍵を配置するサーバー側のファイルはどれか。",
  "choices": [{
    "label": "A",
    "text": "~/.ssh/known_hosts"
  }, {
    "label": "B",
    "text": "~/.ssh/authorized_keys"
  }, {
    "label": "C",
    "text": "/etc/ssh/ssh_config"
  }, {
    "label": "D",
    "text": "~/.ssh/id_rsa.pub"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH公開鍵認証で"],
  "answerHints": ["~/.ssh/authorized_keys"],
  "answerTexts": ["~/.ssh/authorized_keys"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 271,
  "source": "想定",
  "type": "single",
  "question": "passwdコマンドでユーザーアカウントをロックするオプションはどれか。",
  "choices": [{
    "label": "A",
    "text": "-u"
  }, {
    "label": "B",
    "text": "-e"
  }, {
    "label": "C",
    "text": "-l"
  }, {
    "label": "D",
    "text": "-d"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["passwd"],
  "answerHints": ["-l"],
  "answerTexts": ["-l"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 272,
  "source": "想定",
  "type": "single",
  "question": "suコマンドとsudoコマンドの違いとして正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "suはリモート接続用、sudoはローカル接続用のコマンドである"
  }, {
    "label": "B",
    "text": "suとsudoは完全に同じ機能を持つ"
  }, {
    "label": "C",
    "text": "suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"
  }, {
    "label": "D",
    "text": "sudoはユーザーを切り替え、suは管理者権限でコマンドを実行する"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["su"],
  "answerHints": ["suはユーザー"],
  "answerTexts": ["suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 273,
  "source": "想定",
  "type": "single",
  "question": "GPG（GnuPG）の用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ファイルシステムの暗号化"
  }, {
    "label": "B",
    "text": "データの暗号化とデジタル署名"
  }, {
    "label": "C",
    "text": "パスワードのハッシュ化"
  }, {
    "label": "D",
    "text": "ネットワークトラフィックの暗号化"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["GPG（GnuPG）の用途として正しいも"],
  "answerHints": ["データ"],
  "answerTexts": ["データの暗号化とデジタル署名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 274,
  "source": "想定",
  "type": "single",
  "question": "ファイルの拡張属性でイミュータブル（変更不可）に設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "chmod 000 ファイル名"
  }, {
    "label": "B",
    "text": "chattr +i ファイル名"
  }, {
    "label": "C",
    "text": "chown root ファイル名"
  }, {
    "label": "D",
    "text": "setfacl -m u::--- ファイル名"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ファイルの"],
  "answerHints": ["chattr"],
  "answerTexts": ["chattr +i ファイル名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 275,
  "source": "想定",
  "type": "single",
  "question": "suコマンドとsudoコマンドの違いとして正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "sudoはユーザーを切り替え、suは管理者権限でコマンドを実行する"
  }, {
    "label": "B",
    "text": "suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"
  }, {
    "label": "C",
    "text": "suはリモート接続用、sudoはローカル接続用のコマンドである"
  }, {
    "label": "D",
    "text": "suとsudoは完全に同じ機能を持つ"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["su"],
  "answerHints": ["suはユーザー"],
  "answerTexts": ["suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 276,
  "source": "想定",
  "type": "single",
  "question": "passwdコマンドでユーザーアカウントをロックするオプションはどれか。",
  "choices": [{
    "label": "A",
    "text": "-d"
  }, {
    "label": "B",
    "text": "-u"
  }, {
    "label": "C",
    "text": "-e"
  }, {
    "label": "D",
    "text": "-l"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["passwd"],
  "answerHints": ["-l"],
  "answerTexts": ["-l"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 277,
  "source": "想定",
  "type": "single",
  "question": "ファイルの拡張属性でイミュータブル（変更不可）に設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "chown root ファイル名"
  }, {
    "label": "B",
    "text": "chmod 000 ファイル名"
  }, {
    "label": "C",
    "text": "setfacl -m u::--- ファイル名"
  }, {
    "label": "D",
    "text": "chattr +i ファイル名"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["ファイルの"],
  "answerHints": ["chattr"],
  "answerTexts": ["chattr +i ファイル名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 278,
  "source": "想定",
  "type": "single",
  "question": "passwdコマンドでユーザーアカウントをロックするオプションはどれか。",
  "choices": [{
    "label": "A",
    "text": "-u"
  }, {
    "label": "B",
    "text": "-e"
  }, {
    "label": "C",
    "text": "-d"
  }, {
    "label": "D",
    "text": "-l"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["passwd"],
  "answerHints": ["-l"],
  "answerTexts": ["-l"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 279,
  "source": "想定",
  "type": "single",
  "question": "sshd_configでrootのSSHログインを禁止する設定はどれか。",
  "choices": [{
    "label": "A",
    "text": "AllowRoot false"
  }, {
    "label": "B",
    "text": "DenyRoot yes"
  }, {
    "label": "C",
    "text": "PermitRootLogin no"
  }, {
    "label": "D",
    "text": "RootLogin disable"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sshd_config"],
  "answerHints": ["PermitRootLogin"],
  "answerTexts": ["PermitRootLogin no"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 280,
  "source": "想定",
  "type": "single",
  "question": "findコマンドでSUIDが設定されたファイルを検索する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "find / -perm -2000"
  }, {
    "label": "B",
    "text": "find / -perm -0777"
  }, {
    "label": "C",
    "text": "find / -perm -1000"
  }, {
    "label": "D",
    "text": "find / -perm -4000"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["find"],
  "answerHints": ["find / -perm -4000"],
  "answerTexts": ["find / -perm -4000"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 281,
  "source": "想定",
  "type": "single",
  "question": "SSH公開鍵認証でクライアントの公開鍵を配置するサーバー側のファイルはどれか。",
  "choices": [{
    "label": "A",
    "text": "/etc/ssh/ssh_config"
  }, {
    "label": "B",
    "text": "~/.ssh/known_hosts"
  }, {
    "label": "C",
    "text": "~/.ssh/authorized_keys"
  }, {
    "label": "D",
    "text": "~/.ssh/id_rsa.pub"
  }],
  "answer": ["C"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH公開鍵認証で"],
  "answerHints": ["~/.ssh/authorized_keys"],
  "answerTexts": ["~/.ssh/authorized_keys"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 282,
  "source": "想定",
  "type": "single",
  "question": "iptablesでINPUTチェインのデフォルトポリシーをDROPに設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "iptables -D INPUT DROP"
  }, {
    "label": "B",
    "text": "iptables -I INPUT DROP"
  }, {
    "label": "C",
    "text": "iptables -A INPUT DROP"
  }, {
    "label": "D",
    "text": "iptables -P INPUT DROP"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["iptables"],
  "answerHints": ["iptables -P"],
  "answerTexts": ["iptables -P INPUT DROP"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 283,
  "source": "想定",
  "type": "single",
  "question": "iptablesでINPUTチェインのデフォルトポリシーをDROPに設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "iptables -P INPUT DROP"
  }, {
    "label": "B",
    "text": "iptables -A INPUT DROP"
  }, {
    "label": "C",
    "text": "iptables -I INPUT DROP"
  }, {
    "label": "D",
    "text": "iptables -D INPUT DROP"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["iptables"],
  "answerHints": ["iptables -P"],
  "answerTexts": ["iptables -P INPUT DROP"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 284,
  "source": "想定",
  "type": "single",
  "question": "findコマンドでSUIDが設定されたファイルを検索する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "find / -perm -4000"
  }, {
    "label": "B",
    "text": "find / -perm -1000"
  }, {
    "label": "C",
    "text": "find / -perm -0777"
  }, {
    "label": "D",
    "text": "find / -perm -2000"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["find"],
  "answerHints": ["find / -perm -4000"],
  "answerTexts": ["find / -perm -4000"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 285,
  "source": "想定",
  "type": "single",
  "question": "GPG（GnuPG）の用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "ネットワークトラフィックの暗号化"
  }, {
    "label": "B",
    "text": "データの暗号化とデジタル署名"
  }, {
    "label": "C",
    "text": "ファイルシステムの暗号化"
  }, {
    "label": "D",
    "text": "パスワードのハッシュ化"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["GPG（GnuPG）の用途として正しいも"],
  "answerHints": ["データ"],
  "answerTexts": ["データの暗号化とデジタル署名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 286,
  "source": "想定",
  "type": "single",
  "question": "SSH公開鍵認証でクライアントの公開鍵を配置するサーバー側のファイルはどれか。",
  "choices": [{
    "label": "A",
    "text": "~/.ssh/authorized_keys"
  }, {
    "label": "B",
    "text": "~/.ssh/id_rsa.pub"
  }, {
    "label": "C",
    "text": "/etc/ssh/ssh_config"
  }, {
    "label": "D",
    "text": "~/.ssh/known_hosts"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["SSH公開鍵認証で"],
  "answerHints": ["~/.ssh/authorized_keys"],
  "answerTexts": ["~/.ssh/authorized_keys"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 287,
  "source": "想定",
  "type": "single",
  "question": "suコマンドとsudoコマンドの違いとして正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "suとsudoは完全に同じ機能を持つ"
  }, {
    "label": "B",
    "text": "suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"
  }, {
    "label": "C",
    "text": "sudoはユーザーを切り替え、suは管理者権限でコマンドを実行する"
  }, {
    "label": "D",
    "text": "suはリモート接続用、sudoはローカル接続用のコマンドである"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["su"],
  "answerHints": ["suはユーザー"],
  "answerTexts": ["suはユーザーを切り替え、sudoは現在のユーザーのまま特定のコマンドを管理者権限で実行する"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 288,
  "source": "想定",
  "type": "single",
  "question": "GPG（GnuPG）の用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "パスワードのハッシュ化"
  }, {
    "label": "B",
    "text": "ネットワークトラフィックの暗号化"
  }, {
    "label": "C",
    "text": "ファイルシステムの暗号化"
  }, {
    "label": "D",
    "text": "データの暗号化とデジタル署名"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["GPG（GnuPG）の用途として正しいも"],
  "answerHints": ["データ"],
  "answerTexts": ["データの暗号化とデジタル署名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 289,
  "source": "想定",
  "type": "single",
  "question": "GPG（GnuPG）の用途として正しいものはどれか。",
  "choices": [{
    "label": "A",
    "text": "データの暗号化とデジタル署名"
  }, {
    "label": "B",
    "text": "パスワードのハッシュ化"
  }, {
    "label": "C",
    "text": "ネットワークトラフィックの暗号化"
  }, {
    "label": "D",
    "text": "ファイルシステムの暗号化"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["GPG（GnuPG）の用途として正しいも"],
  "answerHints": ["データ"],
  "answerTexts": ["データの暗号化とデジタル署名"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 290,
  "source": "想定",
  "type": "single",
  "question": "findコマンドでSUIDが設定されたファイルを検索する正しい記述はどれか。",
  "choices": [{
    "label": "A",
    "text": "find / -perm -0777"
  }, {
    "label": "B",
    "text": "find / -perm -2000"
  }, {
    "label": "C",
    "text": "find / -perm -1000"
  }, {
    "label": "D",
    "text": "find / -perm -4000"
  }],
  "answer": ["D"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["find"],
  "answerHints": ["find / -perm -4000"],
  "answerTexts": ["find / -perm -4000"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 291,
  "source": "想定",
  "type": "single",
  "question": "sshd_configでrootのSSHログインを禁止する設定はどれか。",
  "choices": [{
    "label": "A",
    "text": "AllowRoot false"
  }, {
    "label": "B",
    "text": "PermitRootLogin no"
  }, {
    "label": "C",
    "text": "DenyRoot yes"
  }, {
    "label": "D",
    "text": "RootLogin disable"
  }],
  "answer": ["B"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sshd_config"],
  "answerHints": ["PermitRootLogin"],
  "answerTexts": ["PermitRootLogin no"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 292,
  "source": "想定",
  "type": "single",
  "question": "sshd_configでrootのSSHログインを禁止する設定はどれか。",
  "choices": [{
    "label": "A",
    "text": "PermitRootLogin no"
  }, {
    "label": "B",
    "text": "DenyRoot yes"
  }, {
    "label": "C",
    "text": "AllowRoot false"
  }, {
    "label": "D",
    "text": "RootLogin disable"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["sshd_config"],
  "answerHints": ["PermitRootLogin"],
  "answerTexts": ["PermitRootLogin no"],
  "chap": "第12章 セキュリティ"
}, {
  "id": 293,
  "source": "想定",
  "type": "single",
  "question": "iptablesでINPUTチェインのデフォルトポリシーをDROPに設定するコマンドはどれか。",
  "choices": [{
    "label": "A",
    "text": "iptables -P INPUT DROP"
  }, {
    "label": "B",
    "text": "iptables -D INPUT DROP"
  }, {
    "label": "C",
    "text": "iptables -I INPUT DROP"
  }, {
    "label": "D",
    "text": "iptables -A INPUT DROP"
  }],
  "answer": ["A"],
  "selectCount": 1,
  "identifyHint": "",
  "decisionKey": "",
  "mnemonic": "",
  "answerKeys": ["iptables"],
  "answerHints": ["iptables -P"],
  "answerTexts": ["iptables -P INPUT DROP"],
  "chap": "第12章 セキュリティ"
}];

// ════════════════════════════════════════════════════════════════
//  HACK × THE × LPIC
//  戦略(STRATEGY.md)を実装したアプリ。
//   核心: 選択肢本文を見せず「問題文→記号」を自力想起させ、反射化する。
//   ・active recall: 記号を言い切ってから採点（眺め禁止）
//   ・spaced repetition: Leitner 5段の箱。正解で昇格・誤答で箱1へ転落
//   ・頭を使わせない: 次に何を解くかはエンジンが選ぶ。判断は「記号は?」だけ
//   ・進捗の主役は「反射化した問題数(=実力)」。ストリークは脇役
//   ・進捗は localStorage 非依存。state 保持 + JSON 書き出し/読み込みで永続化
//  ※ QUESTIONS は本ファイル末尾に同梱（xlsx 全319問を変換したもの）
// ════════════════════════════════════════════════════════════════

const BOX_COUNT = 5; // Leitner の箱数
const GRADUATE_BOX = 5; // この箱に入ったら「反射化(卒業)」とみなす
// 箱ごとの出題優先度（小さいほど高頻度で出る）。箱1=毎回候補, 箱5=たまに確認
const BOX_WEIGHT = {
  1: 16,
  2: 8,
  3: 4,
  4: 2,
  5: 1
};
const SET_SIZE = 10; // 1セットの問題数（マイクロラーニング: 約2分）
const REVEAL_STEP_MARK = /[。．.？?！!、，,\n]/g;
const nowMs = () => typeof performance !== "undefined" && performance.now ? performance.now() : Date.now();
// 反射とみなす制限時間: 問題表示〜正解まで。長文は読む分だけ加算（上限9秒）。
const fastThresholdMs = q => Math.min(9000, 2500 + (q && q.question ? q.question.length : 0) * 120);

// ── 進捗の初期状態 ──
function initProgress(questions) {
  const p = {};
  for (const q of questions) p[q.id] = {
    box: 1,
    seen: 0,
    correct: 0,
    streak: 0
  };
  return p;
}

// ── 出題エンジン: 箱の重みで重み付き抽選。直近に出した問題は避ける ──
function pickQuestion(questions, progress, recentIds) {
  const pool = [];
  for (const q of questions) {
    const st = progress[q.id] || {
      box: 1
    };
    if (recentIds.includes(q.id)) continue; // 直近回避（偽手がかり/連続を防ぐ）
    const w = BOX_WEIGHT[st.box] || 1;
    for (let i = 0; i < w; i++) pool.push(q.id);
  }
  // 全部 recent に入っていたら recent を無視
  const source = pool.length ? pool : questions.map(q => q.id);
  const id = source[Math.floor(Math.random() * source.length)];
  return questions.find(q => q.id === id);
}

// ── 答え合わせ（記述式の正規化） ──
function normalize(s) {
  return (s || "").trim().toLowerCase().replace(/[Ａ-Ｚａ-ｚ０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\s+/g, "").replace(/\/+$/, "");
}
function judge(q, input) {
  if (q.type === "fill") return normalize(input) === normalize(q.answer[0]);
  if (q.type === "multi") {
    const a = [...q.answer].sort().join("");
    const b = [...input].sort().join("");
    return a === b;
  }
  return input[0] === q.answer[0];
}

// ════════════════════════════════════════════════════════════════
//  識別ロジック（このアプリの肝）
//  「開示した範囲だけで他の問題と区別できる地点まで自動で一気に開示する」
//  そのために全問題を事前解析し、各問題に
//   ・firstRevealLen : 第1段でここまで見せれば一意に識別できる文字数
//   ・ambiguous      : 全文見せても他と区別できない（=記号が割れる）問題か
//  を付与する。ambiguous な問題は「記号」ではなく「正解の中身」を選ばせる。
// ════════════════════════════════════════════════════════════════

// 識別判定用の正規化：枝詞・記号・空白・末尾ノイズを吸収
function normForIdentify(s) {
  let t = s || "";
  t = t.split(/クラ[ウド]資|LPIC-1:/)[0]; // 末尾に混入したページノイズを除去
  t = t.toLowerCase();
  // 共通の枕詞は識別に寄与しないので除去（先頭にあるもの）
  t = t.replace(/^(次の中から[、,]?|次のうち[、,]?|次の)/g, "");
  t = t.replace(/[\s、。，．.,]/g, "");
  return t;
}

// 全問題を一度だけ解析（モジュールロード時）
const ANALYSIS = (() => {
  const norms = QUESTIONS.map(q => normForIdentify(q.question));
  const out = QUESTIONS.map((q, idx) => {
    const me = norms[idx];
    // me を一意に識別できる最小prefix長（正規化文字列上）
    let uniqLen = me.length;
    let found = false;
    for (let L = 1; L <= me.length; L++) {
      const pre = me.slice(0, L);
      let clash = false;
      for (let j = 0; j < norms.length; j++) {
        if (j !== idx && norms[j].startsWith(pre)) {
          clash = true;
          break;
        }
      }
      if (!clash) {
        uniqLen = L;
        found = true;
        break;
      }
    }
    // found=false は「全文読んでも他と被る」= ambiguous
    return {
      uniqLen,
      ambiguous: !found,
      norm: me
    };
  });
  return out;
})();

// 正規化prefix長 → 元の問題文での開示文字数に変換し、文節境界まで伸ばす
function firstRevealCutInOriginal(q, uniqLenNorm) {
  const orig = q.question;
  // 元文を1文字ずつ正規化しながら、正規化長が uniqLenNorm に達する位置を探す
  let acc = 0;
  let pos = orig.length;
  for (let i = 1; i <= orig.length; i++) {
    const normed = normForIdentify(orig.slice(0, i));
    if (normed.length >= uniqLenNorm) {
      pos = i;
      break;
    }
  }
  // 文節境界（句読点・改行・スペース）まで前進して自然な切れ目に
  const tail = orig.slice(pos);
  const m = tail.match(/^[^。．\.？\?！\!、，,\n\s]*[。．\.？\?！\!、，,\n\s]?/);
  if (m) pos += m[0].length;
  return Math.min(pos, orig.length);
}

// ── 段階開示用セグメント ──
// 第1段 = 識別できる地点まで（自動で一気に開示）。以降は句読点で1段ずつ。
function segments(q, analysis) {
  const t = q.question;
  const a = analysis || {
    uniqLen: 0,
    ambiguous: false
  };
  const cuts = [];
  // 識別キーが手動指定されていれば優先
  if (q.identifyHint && t.includes(q.identifyHint)) {
    cuts.push(t.indexOf(q.identifyHint) + q.identifyHint.length);
  } else {
    // 自動：識別できる地点まで
    cuts.push(firstRevealCutInOriginal(q, a.uniqLen));
  }
  let m;
  REVEAL_STEP_MARK.lastIndex = 0;
  while (m = REVEAL_STEP_MARK.exec(t)) cuts.push(m.index + 1);
  cuts.push(t.length);
  // 第1段より手前の細かい区切りは捨てる（枝詞の途中で止めない）
  const first = cuts[0];
  const uniq = [...new Set(cuts.filter(x => x >= first))].sort((a, b) => a - b);
  const segs = [];
  let prev = 0;
  for (const e of uniq) {
    if (e > prev) {
      segs.push(t.slice(0, e));
      prev = e;
    }
  }
  return segs.length ? segs : [t];
}
function comboTier(c) {
  if (c >= 20) return {
    name: "BLAZE",
    glow: "#ff6b6b",
    soft: "#ffb3b3"
  };
  if (c >= 10) return {
    name: "FEVER",
    glow: "#ffb800",
    soft: "#ffe08a"
  };
  if (c >= 5) return {
    name: "HOT",
    glow: "#34d39e",
    soft: "#8ef0cf"
  };
  return {
    name: "",
    glow: "#5b9bff",
    soft: "#a7c6ff"
  };
}

// 問題文中の識別キー（複数）に下線を引く。keys が空/未指定なら素のテキスト。
function Highlight({
  text,
  keys,
  color,
  on,
  variant = "underline"
}) {
  if (!on || !keys || keys.length === 0) return /*#__PURE__*/React.createElement(React.Fragment, null, text);
  // 出現位置を集めて重複・重なりを除去
  const ranges = [];
  for (const k of keys) {
    if (!k) continue;
    let from = 0,
      idx;
    while ((idx = text.indexOf(k, from)) !== -1) {
      ranges.push([idx, idx + k.length]);
      from = idx + k.length;
    }
  }
  if (ranges.length === 0) return /*#__PURE__*/React.createElement(React.Fragment, null, text);
  ranges.sort((a, b) => a[0] - b[0]);
  // 重なりをマージ
  const merged = [ranges[0]];
  for (let i = 1; i < ranges.length; i++) {
    const last = merged[merged.length - 1];
    if (ranges[i][0] <= last[1]) last[1] = Math.max(last[1], ranges[i][1]);else merged.push(ranges[i]);
  }
  const parts = [];
  let pos = 0;
  merged.forEach(([s, e], i) => {
    if (s > pos) parts.push(/*#__PURE__*/React.createElement("span", {
      key: "n" + i
    }, text.slice(pos, s)));
    const hStyle = variant === "marker" ? {
      background: color,
      color: "#15140a",
      fontWeight: 800,
      borderRadius: 3,
      padding: "1px 3px",
      WebkitBoxDecorationBreak: "clone",
      boxDecorationBreak: "clone"
    } : variant === "soft" ? {
      color,
      fontWeight: 700
    } // 下線なし・太字・色のみ（リンク誤認を避ける）
    : {
      color,
      borderBottom: `2px solid ${color}`,
      fontWeight: 800
    };
    parts.push(/*#__PURE__*/React.createElement("span", {
      key: "h" + i,
      style: hStyle
    }, text.slice(s, e)));
    pos = e;
  });
  if (pos < text.length) parts.push(/*#__PURE__*/React.createElement("span", {
    key: "tail"
  }, text.slice(pos)));
  return /*#__PURE__*/React.createElement(React.Fragment, null, parts);
}

// ════════════════════════════════════════════════════════════════
//  学習モデル: 章(第N章)単位で「覚える→テスト」を反復。
//   ・覚える: 1ページ10問のリスト。答えは隠し、ホバー/タップで表示（赤シート式）。
//   ・テスト: 同じ章の問題をまるごと出題。速度や箱は無し。とにかく覚えるテスト。
//   ・バッジ: テスト正答率90%以上でその章に🏅（localStorageで永続化）。
// ════════════════════════════════════════════════════════════════
const PAGE_SIZE = 10; // 覚える画面の1ページ表示数
const PASS_PCT = 90; // バッジ獲得ライン（正答率%）
// 総合テスト（模試）: 全範囲から EXAM_SIZE 問。EXAM_PASS 以上で合格＝修了バッジ(銀)、EXAM_GOLD 以上で金バッジ。
const EXAM_SIZE = 60; // 出題数
const EXAM_PASS = 42; // 合格ライン（7割）
const EXAM_GOLD = 50; // 金バッジライン（豪華演出）
const EXAM_SLOTS = 5; // 修了バッジのコレクション枠
const RANDOM_BLOCK_N = 20; // ランダム演習（復習用）: 選んだブロックからランダム出題する固定数
// 8ブロックの問数（章順フラット319問を先頭から区切る）。奇数=イベント50 / 偶数=自習30,29。
const BLOCK_SIZES = [50, 30, 50, 30, 50, 30, 55];

// 章ラベル("第N章 タイトル")から章番号を取り出す（フラット配列の章順ソートに使用）
const chapNo = c => {
  const m = /第\s*([0-9]+)\s*章/.exec(c || "");
  return m ? +m[1] : null;
}; // 章番号

// 配列をシャッフルして新配列を返す（Fisher–Yates・非破壊）。ランダム出題で使用。
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 答えをぼかして隠し、ホバー/タップで見せる
function HideAnswer({
  children
}) {
  const [shown, setShown] = useState(false);
  return /*#__PURE__*/React.createElement("span", {
    onClick: () => setShown(s => !s),
    className: "hideans" + (shown ? " shown" : "")
  }, children);
}

// 覚える画面の1問カード。
//  ・問題文をクリック → 全選択肢を展開（正解の「見分けポイント」に下線）。
//    「下線だけ見れば、他の選択肢の中から答えを選べる」を自分で確認するため。
//  ・答えはホバー/タップで表示（赤シート式）。
function StudyCard({
  q,
  mono
}) {
  const [showChoices, setShowChoices] = useState(true); // 暗記のテンポ優先：最初から正解の選択肢を開いておく（折りたたみも可）
  const ansSet = new Set(q.answer);
  const texts = q.answerTexts && q.answerTexts.length ? q.answerTexts : q.answer;
  const hintFor = label => {
    const k = q.answer.indexOf(label);
    return k >= 0 && q.answerHints && q.answerHints[k] ? [q.answerHints[k]] : [];
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#181f2a",
      border: "1px solid #2a3543",
      borderRadius: 12,
      padding: "14px 16px",
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: 11,
      opacity: 0.4,
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("span", null, "#", q.id, "\u30FB", q.source), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "#5b9bff",
      opacity: 0.8
    }
  }, showChoices ? "▲ 閉じる" : q.type === "fill" ? "▼ クリックで答え" : "▼ クリックで選択肢")), /*#__PURE__*/React.createElement("div", {
    onClick: () => setShowChoices(s => !s),
    style: {
      fontSize: 17,
      fontWeight: 600,
      lineHeight: 1.75,
      whiteSpace: "pre-wrap",
      cursor: "pointer",
      letterSpacing: 0.2
    }
  }, /*#__PURE__*/React.createElement(Highlight, {
    text: q.question,
    keys: q.answerKeys,
    color: "#5cc8f5",
    on: true,
    variant: "soft"
  })), showChoices && (q.type !== "fill" ? /*#__PURE__*/React.createElement("div", {
    className: "card-in",
    style: {
      marginTop: 10,
      display: "flex",
      flexDirection: "column",
      gap: 6
    }
  }, q.choices.map(c => {
    const correct = ansSet.has(c.label);
    return /*#__PURE__*/React.createElement("div", {
      key: c.label,
      style: {
        display: "flex",
        gap: 10,
        alignItems: "baseline",
        padding: "7px 11px",
        borderRadius: 9,
        background: correct ? "#13241f" : "transparent",
        border: `1px solid ${correct ? "#34d39e55" : "#232d3b"}`
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        color: correct ? "#34d39e" : "#555",
        minWidth: 14,
        textAlign: "center",
        fontWeight: 800
      }
    }, c.label), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        fontFamily: mono,
        lineHeight: 1.5,
        color: correct ? "#eceff4" : "#8b97a8"
      }
    }, correct ? /*#__PURE__*/React.createElement(Highlight, {
      text: c.text,
      keys: hintFor(c.label),
      color: "#f6c247",
      on: true,
      variant: "marker"
    }) : c.text));
  })) : /*#__PURE__*/React.createElement("div", {
    className: "card-in",
    style: {
      marginTop: 10,
      padding: "9px 12px",
      borderRadius: 9,
      background: "#13241f",
      border: "1px solid #34d39e55"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 11,
      color: "#34d39e",
      marginRight: 8
    }
  }, "\u7B54\u3048"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16,
      fontWeight: 800,
      fontFamily: mono,
      color: "#eceff4"
    }
  }, texts.map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, i > 0 ? "　/　" : "", /*#__PURE__*/React.createElement(Highlight, {
    text: t,
    keys: q.answerHints && q.answerHints[i] ? [q.answerHints[i]] : [],
    color: "#f6c247",
    on: true,
    variant: "marker"
  })))))));
}
function App() {
  const questions = QUESTIONS;
  // 8ブロック化: まず章番号で安定ソートした「章順フラット配列(319問)」を作り、
  // 先頭から BLOCK_SIZES で区切って8ブロックにする。章内順(模試→想定)は元データ順を維持。
  //   sections[i] = ブロックiの問題配列 / sectionLabels[i] = "ブロックN"
  //   blocks[i]   = { no, kind(イベント/自習), size, chapSpan, chunkCount }
  const {
    sections,
    sectionLabels,
    blocks
  } = useMemo(() => {
    // 章番号順の安定グルーピング → フラット化
    const map = new Map();
    for (const q of questions) {
      const c = q.chap || "その他";
      if (!map.has(c)) map.set(c, []);
      map.get(c).push(q);
    }
    const chapLabels = [...map.keys()].sort((a, b) => (chapNo(a) ?? 999) - (chapNo(b) ?? 999) || a.localeCompare(b));
    const flat = chapLabels.flatMap(c => map.get(c)); // 319問・章順フラット

    // 固定サイズで8分割（合計319）。合計がデータ数とズレても端数は最後のブロックに寄せる。
    const secs = [];
    let pos = 0;
    for (let i = 0; i < BLOCK_SIZES.length; i++) {
      const size = i === BLOCK_SIZES.length - 1 ? flat.length - pos : BLOCK_SIZES[i];
      secs.push(flat.slice(pos, pos + size));
      pos += size;
    }
    const labels = secs.map((_, i) => `ブロック${i + 1}`);
    const blks = secs.map((qs, i) => {
      const nos = qs.map(q => chapNo(q.chap)).filter(n => n != null);
      const lo = Math.min(...nos),
        hi = Math.max(...nos);
      const chapSpan = nos.length === 0 ? "" : lo === hi ? `第${lo}章` : `第${lo}〜${hi}章`;
      return {
        no: i + 1,
        kind: i % 2 === 0 ? "イベント" : "自習",
        // 奇数ブロック(①③⑤⑦)=イベント / 偶数=自習
        size: qs.length,
        chapSpan,
        chunkCount: Math.max(1, Math.ceil(qs.length / PAGE_SIZE))
      };
    });
    return {
      sections: secs,
      sectionLabels: labels,
      blocks: blks
    };
  }, [questions]);
  const [screen, setScreen] = useState("home"); // home | testpick | study | test | result
  const [secIdx, setSecIdx] = useState(0);
  const [pickedSec, setPickedSec] = useState(null); // ホームのグリッドで開いているブロック（null=未選択）
  const [pickChunks, setPickChunks] = useState(() => new Set()); // testpick で選択中のチャンクindex集合

  // バッジ/最高スコア（localStorageで永続化）。8ブロック化で index 体系が変わるため新キーに移行。
  const [records, setRecords] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("reflex102-records-blk") || "{}");
    } catch {
      return {};
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("reflex102-records-blk", JSON.stringify(records));
    } catch (e) {}
  }, [records]);

  // 総合テスト（模試）の修了バッジ。"silver"(42〜49) / "gold"(50〜) を最大 EXAM_SLOTS 枠まで貯める。localStorageで永続化。
  const [examSlots, setExamSlots] = useState(() => {
    try {
      const v = JSON.parse(localStorage.getItem("reflex102-exam") || "[]");
      return Array.isArray(v) ? v.slice(0, EXAM_SLOTS) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("reflex102-exam", JSON.stringify(examSlots));
    } catch (e) {}
  }, [examSlots]);

  // 間違えた問題（id→true）。テストで誤答→追加、正解→除去。localStorageで永続化。
  const [wrongIds, setWrongIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("reflex102-wrong") || "{}");
    } catch {
      return {};
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("reflex102-wrong", JSON.stringify(wrongIds));
    } catch (e) {}
  }, [wrongIds]);

  // 暗記モード: 10問ずつ「覚える→テスト」を繰り返す
  const [studyChunk, setStudyChunk] = useState(0); // 現在の10問セット
  const [studySub, setStudySub] = useState("learn"); // learn | quizdone
  const [quizScore, setQuizScore] = useState(null); // 暗記内テストの点 {correct,total}
  // セットごとの学習状態（localStorageで永続化）。studyProgress[secIdx][chunk] = 一発正解できなかった問題ID配列。
  //   undefined=未挑戦 / []=全問一発正解(完了) / [id,...]=ミスが残っている
  const [studyProgress, setStudyProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("reflex102-study-blk") || "{}");
    } catch {
      return {};
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("reflex102-study-blk", JSON.stringify(studyProgress));
    } catch (e) {}
  }, [studyProgress]);

  // テスト/クイズ共通ランナー状態
  const [testQueue, setTestQueue] = useState([]); // 出題中の問題配列
  const [testMode, setTestMode] = useState("section"); // section(章・バッジ) | study(10・暗記)
  const [testPos, setTestPos] = useState(0);
  const [testResults, setTestResults] = useState([]); // [{id, ok}]
  const [phase, setPhase] = useState("answer"); // answer | reveal
  const [multiSel, setMultiSel] = useState([]);
  const [fillVal, setFillVal] = useState("");
  const [lastOk, setLastOk] = useState(null);
  const [lastInput, setLastInput] = useState(null); // 直近のユーザー回答（選択肢の印用）
  const [lastScore, setLastScore] = useState(null); // セクション結果画面用
  const [retry, setRetry] = useState(false); // 暗記10問テストで同じ問題をやり直し中（採点には影響させない）
  const [fullBlock, setFullBlock] = useState(true); // 直近のsectionテストがブロック全問か（🏅バッジ判定用）

  // ランダム出題モード
  const [randomLabel, setRandomLabel] = useState(""); // 実行中のスコープ表示名（"総合" or "ブロックN"）
  const [lastRandom, setLastRandom] = useState(null); // 再実行用 {scopeIdx, count}

  const secQuestions = sections[secIdx] || [];
  const chunkCount = Math.max(1, Math.ceil(secQuestions.length / PAGE_SIZE));
  const chunkQs = secQuestions.slice(studyChunk * PAGE_SIZE, studyChunk * PAGE_SIZE + PAGE_SIZE);
  const badgeCount = Object.values(records).filter(r => r && r.badge).length;
  const wrongList = questions.filter(q => wrongIds[q.id]); // 間違えた問題

  // ── 覚える進捗（セット単位） ──
  const blockChunks = i => Math.max(1, Math.ceil((sections[i] || []).length / PAGE_SIZE)); // そのブロックのセット数
  const setDoneCount = i => {
    // 全問一発正解でクリアしたセット数
    const p = studyProgress[i] || {};
    let n = 0;
    for (let k = 0; k < blockChunks(i); k++) {
      const m = p[k];
      if (m && m.length === 0) n++;
    }
    return n;
  };
  const setDots = i => {
    // 各セットの状態ドット（● 完了 / ◐ ミス残り / ○ 未着手）
    const p = studyProgress[i] || {};
    return Array.from({
      length: blockChunks(i)
    }, (_, k) => {
      const m = p[k];
      const done = m && m.length === 0,
        partial = m && m.length > 0;
      const color = done ? "#34d39e" : partial ? "#f6c247" : "#5b6878";
      return /*#__PURE__*/React.createElement("span", {
        key: k,
        "aria-hidden": "true",
        style: {
          fontSize: 14,
          lineHeight: 1,
          color
        }
      }, done ? "●" : partial ? "◐" : "○");
    });
  };

  // ── 総合テストの修了バッジ表示 ──
  const examGoldCount = examSlots.filter(s => s === "gold").length;
  const examComplete = examSlots.length >= EXAM_SLOTS; // 5枠コンプ
  const examMastered = examComplete && examGoldCount >= EXAM_SLOTS; // 全枠金＝完全制覇
  // 5枠のコレクション帯（🥇金 / 🏅銀 / 空）。size でアイコンの大きさを変える。
  const examStrip = (size = 26) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      gap: 6
    }
  }, Array.from({
    length: EXAM_SLOTS
  }, (_, k) => {
    const t = examSlots[k];
    return /*#__PURE__*/React.createElement("span", {
      key: k,
      "aria-hidden": "true",
      style: {
        width: size + 8,
        height: size + 8,
        borderRadius: 9,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size,
        background: t === "gold" ? "#2a220e" : t === "silver" ? "#182430" : "#141b26",
        border: `1px solid ${t === "gold" ? "#e0a83088" : t === "silver" ? "#34d39e55" : "#232d3b"}`
      }
    }, t === "gold" ? "🥇" : t === "silver" ? "🏅" : "");
  }));

  // ── スタイル（暗記特化: 落ち着いた濃紺、最小限のグロー） ──
  const wrap = {
    minHeight: "100vh",
    boxSizing: "border-box",
    background: "radial-gradient(110% 60% at 50% 0%, #182238, transparent 62%), linear-gradient(180deg,#11161f,#0d1117)",
    color: "#eceff4",
    fontFamily: "system-ui, -apple-system, 'Hiragino Sans', sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "20px 16px",
    overflowX: "hidden"
  };
  const mono = "ui-monospace, 'SF Mono', Menlo, monospace";

  // ── 操作 ──
  function openStudy(i) {
    setSecIdx(i);
    setStudyChunk(0);
    setStudySub("learn");
    setScreen("study");
  }
  function beginRun(queue, mode) {
    setTestQueue(queue);
    setTestMode(mode);
    setTestPos(0);
    setTestResults([]);
    setPhase("answer");
    setMultiSel([]);
    setFillVal("");
    setLastOk(null);
    setRetry(false);
    setScreen("test");
  }
  // チャンク選択テスト画面を開く（初期は全チャンク選択）
  function openTestPick(i) {
    setSecIdx(i);
    const n = Math.max(1, Math.ceil((sections[i] || []).length / PAGE_SIZE));
    setPickChunks(new Set(Array.from({
      length: n
    }, (_, k) => k)));
    setScreen("testpick");
  }
  function startTest(i) {
    setSecIdx(i);
    setFullBlock(true);
    beginRun(sections[i] || [], "section");
  } // ブロック全問・🏅
  // testpick で選んだチャンクの問題をフラット順に連結して出題。全チャンク選択のときだけ🏅対象。
  function startPickTest() {
    const all = sections[secIdx] || [];
    const n = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
    const idxs = [...pickChunks].sort((a, b) => a - b);
    const queue = idxs.flatMap(c => all.slice(c * PAGE_SIZE, c * PAGE_SIZE + PAGE_SIZE));
    if (queue.length === 0) return;
    setFullBlock(pickChunks.size === n);
    beginRun(queue, "section");
  }
  function startChunkQuiz() {
    beginRun(chunkQs, "study");
  } // この10問
  function startChunkMisses() {
    // この回で一発正解できなかった問題だけ
    const ids = new Set((studyProgress[secIdx] || {})[studyChunk] || []);
    beginRun(chunkQs.filter(q => ids.has(q.id)), "study");
  }
  function startReview() {
    beginRun(wrongList.slice(), "review");
  } // 間違えた問題に挑戦

  // ── ランダム出題 ──
  const poolOf = scope => scope >= 0 ? sections[scope] || [] : questions; // 0〜7=ブロック
  // ランダム演習（復習用）: ブロックを選ぶだけの画面。ブロックをタップ＝RANDOM_BLOCK_N 問で即開始。
  function openBlockRandom() {
    setScreen("randompick");
  }
  function startRandom(scopeIdx, count) {
    const pool = poolOf(scopeIdx);
    const queue = shuffle(pool).slice(0, Math.min(count, pool.length));
    if (queue.length === 0) return;
    setRandomLabel(scopeIdx >= 0 ? sectionLabels[scopeIdx] : "総合");
    setLastRandom({
      scopeIdx,
      count
    });
    setFullBlock(false); // 🏅対象外（純粋な演習）
    beginRun(queue, "random");
  }
  // 直近ランダム演習で間違えた問題だけを再出題（結果はまた random 扱いなので連鎖する）。
  function startRandomMisses(missed) {
    if (missed && missed.length) beginRun(shuffle(missed), "random");
  }

  // ── 総合テスト（模試）: 全範囲から EXAM_SIZE 問をランダム出題 ──
  function startExam() {
    const queue = shuffle(questions).slice(0, Math.min(EXAM_SIZE, questions.length));
    if (queue.length === 0) return;
    setFullBlock(false);
    beginRun(queue, "exam");
  }
  function submitAnswer(input) {
    const q = testQueue[testPos];
    if (!q || phase !== "answer") return;
    const ok = judge(q, input);
    setLastOk(ok);
    setLastInput(input);
    // やり直し中（暗記10問テスト）は採点・復習プールに反映しない＝最初の不正解のまま。
    if (!retry) {
      setTestResults(r => [...r, {
        id: q.id,
        ok
      }]);
      // 誤答は復習プールへ。正解したら除外（どのテストでも共通）。
      setWrongIds(w => {
        const n = {
          ...w
        };
        if (ok) delete n[q.id];else n[q.id] = true;
        return n;
      });
    }
    setPhase("reveal");
  }
  // 暗記10問テストで同じ問題を解き直す（採点は最初の結果のまま）。
  function retryQuestion() {
    setPhase("answer");
    setMultiSel([]);
    setFillVal("");
    setLastOk(null);
    setRetry(true);
  }
  function nextTest() {
    const next = testPos + 1;
    if (next >= testQueue.length) {
      const correct = testResults.filter(r => r.ok).length; // 直近回答まで反映済み
      const total = testQueue.length;
      const pct = Math.round(correct / total * 100);
      if (testMode === "section") {
        const pass = pct >= PASS_PCT; // このテスト単体の合否（部分選択でも表示する）
        const badge = fullBlock && pass; // 🏅ブロック合格は「全チャンク選択で合格」のときだけ
        // 成績(best/badge)は全ブロックテストのときだけ永続化。部分選択は記録しない。
        if (fullBlock) {
          setRecords(rec => {
            const prev = rec[secIdx] || {
              best: 0,
              badge: false
            };
            return {
              ...rec,
              [secIdx]: {
                best: Math.max(prev.best, pct),
                badge: prev.badge || badge
              }
            };
          });
        }
        setLastScore({
          correct,
          total,
          pct,
          badge,
          pass,
          full: fullBlock
        });
        setScreen("result");
      } else if (testMode === "exam") {
        // 総合テスト（模試）: 合否＋修了バッジ
        const pass = correct >= EXAM_PASS;
        const gold = correct >= EXAM_GOLD;
        const tier = gold ? "gold" : "silver";
        if (pass) {
          // 空き枠があれば埋める。満杯かつ金なら銀を1つ金に格上げ（＝全枠金＝完全制覇へ）。
          setExamSlots(prev => {
            const slots = prev.slice(0, EXAM_SLOTS);
            if (slots.length < EXAM_SLOTS) slots.push(tier);else if (gold) {
              const i = slots.indexOf("silver");
              if (i >= 0) slots[i] = "gold";
            }
            return slots;
          });
        }
        setLastScore({
          correct,
          total,
          pct,
          exam: true,
          pass,
          gold,
          tier: pass ? tier : null
        });
        setScreen("result");
      } else if (testMode === "review") {
        // 間違えた問題の復習: バッジ無し、結果画面へ
        setLastScore({
          correct,
          total,
          pct,
          badge: false,
          review: true
        });
        setScreen("result");
      } else if (testMode === "random") {
        // ランダム演習: バッジ無し、結果画面へ
        // この回で間違えた問題を lastScore に持たせ、「この演習のミスに挑戦」導線に使う。
        const missedIds = new Set(testResults.filter(r => !r.ok).map(r => r.id));
        const missed = testQueue.filter(q => missedIds.has(q.id));
        setLastScore({
          correct,
          total,
          pct,
          badge: false,
          random: true,
          label: randomLabel,
          missed
        });
        setScreen("result");
      } else {
        // 暗記内テスト: 採点して暗記画面へ戻る
        setQuizScore({
          correct,
          total
        });
        // このセットで一発正解できなかった問題IDを永続化（retry分は testResults に載らないので「最初の回答」で判定）。
        // 出題キュー内の誤答のみを残す。ミス挑戦時はキュー＝前回のミスなので、正解できたものが自動的に外れて完了(=[])に近づく。
        const missedIds = new Set(testResults.filter(r => !r.ok).map(r => r.id));
        const stillMissedIds = testQueue.filter(q => missedIds.has(q.id)).map(q => q.id);
        setStudyProgress(prev => {
          const sec = {
            ...(prev[secIdx] || {})
          };
          sec[studyChunk] = stillMissedIds;
          return {
            ...prev,
            [secIdx]: sec
          };
        });
        setStudySub("quizdone");
        setScreen("study");
      }
      return;
    }
    setTestPos(next);
    setPhase("answer");
    setMultiSel([]);
    setFillVal("");
    setLastOk(null);
    setRetry(false);
  }

  // キーボード（テスト）: single=A〜E/1〜5、reveal=Enterで次へ
  useEffect(() => {
    if (screen !== "test") return;
    const q = testQueue[testPos];
    const h = e => {
      if (e.repeat) return; // キーリピート（押しっぱなし）での連続発火を無視＝記述入力のEnterでreveal画面を飛ばさない
      if (phase === "reveal") {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          // 暗記10問テストで不正解なら Enter はやり直し（次へは出さない）。それ以外は次へ。
          if (testMode === "study" && !lastOk) retryQuestion();else nextTest();
        }
        return;
      }
      if (!q) return;
      if (q.type === "single") {
        const map = {
          a: "A",
          b: "B",
          c: "C",
          d: "D",
          e: "E",
          "1": "A",
          "2": "B",
          "3": "C",
          "4": "D",
          "5": "E"
        };
        const lab = map[e.key.toLowerCase()];
        if (lab && q.choices.some(c => c.label === lab)) submitAnswer([lab]);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });
  const styleTag = /*#__PURE__*/React.createElement("style", null, `
      .hideans{ filter: blur(6px); cursor: pointer; transition: filter .12s; border-radius: 5px; }
      .hideans:hover, .hideans.shown{ filter: none; }
      .row:hover{ border-color:#3a4658 !important; }
      .secrow:hover{ background:#1a2230 !important; }
      .secrow:active{ background:#1c2534 !important; }
      .panel-in{ animation: panelin .2s ease; }
      @keyframes panelin{ from{ opacity:0; transform:translateY(-6px) } to{ opacity:1; transform:none } }
      .iconbtn:hover{ border-color:#3a4658 !important; color:#eceff4 !important; background:#222b38 !important; }
      .secbtn:hover{ filter: brightness(1.18); }
      .secbtn:active{ transform: scale(.97); }
      .choice:hover{ border-color:#5b9bff !important; }
      .choice:active{ transform: scale(.99); }
      .card-in{ animation: fadein .25s ease; }
      /* opacity は 0 にしない（不正解→次へ で shake と animation を奪い合い fadein が再発火し、カードが一瞬消える＝白フラッシュになるため）。スライドのみ。 */
      @keyframes fadein{ from{transform:translateY(4px)} to{transform:none} }
      @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-7px)}75%{transform:translateX(6px)}}
      .shake{ animation: shake .3s; }
      button:focus-visible,input:focus-visible{ outline:2px solid #8ef0cf; outline-offset:2px; }
      @media (prefers-reduced-motion: reduce){ *{animation:none !important} }
    `);

  // ════════════════ HOME（ブロック一覧） ════════════════
  if (screen === "home") {
    return /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, styleTag, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 480,
        width: "100%",
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        marginBottom: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 3,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        fontSize: 20,
        fontWeight: 900,
        letterSpacing: 2,
        margin: 0,
        whiteSpace: "nowrap",
        background: "linear-gradient(90deg,#5b9bff,#34d39e)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent"
      }
    }, "HACK \xD7 THE \xD7 LPIC 102"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: 2,
        color: "#5b7088"
      }
    }, "LPIC 102\u5BFE\u7B56\u554F\u984C")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 7,
        padding: "5px 12px",
        borderRadius: 999,
        background: "#161d28",
        border: "1px solid #252f3d",
        flex: "0 0 auto"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: 2,
        color: "#5b7088"
      }
    }, "BADGE"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 800,
        color: badgeCount > 0 ? "#34d39e" : "#c2cad8"
      }
    }, badgeCount, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#5b6878",
        fontWeight: 700
      }
    }, " / ", sections.length)))), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: "0 0 20px",
        fontSize: 12.5,
        lineHeight: 1.7,
        color: "#8794a6"
      }
    }, "\u554F\u984C\u3092\u8AAD\u3093\u3067\u3001\u53CD\u5C04\u7684\u306B\u6B63\u89E3\u306E\u9078\u629E\u80A2\u3092\u9078\u3079\u308B\u3088\u3046\u306B\u3059\u308B\u30C8\u30EC\u30FC\u30CB\u30F3\u30B0\u3067\u3059\u3002", /*#__PURE__*/React.createElement("br", null), "\u5404\u30D6\u30ED\u30C3\u30AF\u306E\u30C6\u30B9\u30C8\u30679\u5272\u3092\u53D6\u308B\u3068\u30D0\u30C3\u30B8\u3092\u7372\u5F97\u3002", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#c2cad8",
        fontWeight: 700
      }
    }, "\u51688\u500B\u306E\u30D0\u30C3\u30B8\u3092\u96C6\u3081\u305F\u3089\u3001\u6E96\u5099\u5B8C\u4E86\uFF01")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, sections.map((sec, i) => {
      const rec = records[i] || {
        best: 0,
        badge: false
      };
      const picked = pickedSec === i;
      const blk = blocks[i] || {
        no: i + 1,
        kind: "",
        chapSpan: ""
      };
      const isEvent = blk.kind === "イベント";
      const tagColor = isEvent ? "#9ec3ff" : "#5ee0b4"; // イベント=青 / 自習=緑
      const tagBg = isEvent ? "#16233a" : "#132720";
      return /*#__PURE__*/React.createElement("div", {
        key: i,
        style: {
          background: "#161d28",
          border: `1px solid ${picked ? "#3f6aa8" : rec.badge ? "#34d39e33" : "#232d3b"}`,
          borderRadius: 13,
          overflow: "hidden",
          transition: "border-color .15s"
        }
      }, /*#__PURE__*/React.createElement("button", {
        onClick: () => setPickedSec(picked ? null : i),
        className: "secrow",
        "aria-expanded": picked,
        "aria-label": `${sectionLabels[i]}・${blk.kind}${rec.badge ? "・達成" : rec.best > 0 ? `・${rec.best}%` : "・未挑戦"}`,
        style: {
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 14px",
          cursor: "pointer",
          background: "transparent",
          border: "none",
          color: "inherit",
          textAlign: "left"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 28,
          height: 28,
          flex: "0 0 auto",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: rec.badge ? 16 : 14,
          fontWeight: 800,
          background: rec.badge ? "#15291f" : "#1b2330",
          border: `1px solid ${rec.badge ? "#34d39e55" : "#2a3543"}`,
          color: rec.badge ? "#34d39e" : "#9aa6b6"
        }
      }, rec.badge ? "🏅" : blk.no), /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          gap: 2
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 7,
          fontSize: 15,
          fontWeight: 800
        }
      }, sectionLabels[i], /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          fontWeight: 800,
          letterSpacing: 0.5,
          color: tagColor,
          background: tagBg,
          border: `1px solid ${tagColor}44`,
          borderRadius: 6,
          padding: "1px 6px"
        }
      }, blk.kind)), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          fontWeight: 600,
          color: "#5b6878"
        }
      }, blk.chapSpan, " \u30FB ", sec.length, "\u554F")), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          fontWeight: 700,
          whiteSpace: "nowrap",
          color: rec.badge ? "#34d39e" : rec.best > 0 ? "#f6c247" : "#5b6878"
        }
      }, rec.badge ? "🏅" : rec.best > 0 ? `${rec.best}%` : "未挑戦"), /*#__PURE__*/React.createElement("span", {
        "aria-hidden": "true",
        style: {
          flex: "0 0 auto",
          color: "#5b6878",
          fontSize: 12,
          transition: "transform .18s",
          transform: picked ? "rotate(180deg)" : "none"
        }
      }, "\u25BE")), picked && /*#__PURE__*/React.createElement("div", {
        className: "panel-in",
        style: {
          display: "flex",
          gap: 10,
          padding: "0 14px 13px"
        }
      }, /*#__PURE__*/React.createElement("button", {
        onClick: () => openStudy(i),
        className: "secbtn",
        style: {
          flex: 1,
          padding: "10px 0",
          borderRadius: 10,
          fontSize: 14,
          fontWeight: 800,
          cursor: "pointer",
          background: "#13241f",
          border: "1px solid #2f6f5c",
          color: "#5ee0b4"
        }
      }, "\u899A\u3048\u308B"), /*#__PURE__*/React.createElement("button", {
        onClick: () => openTestPick(i),
        className: "secbtn",
        style: {
          flex: 1,
          padding: "10px 0",
          borderRadius: 10,
          fontSize: 14,
          fontWeight: 800,
          cursor: "pointer",
          background: "#1a2740",
          border: "1px solid #3f6aa8",
          color: "#9ec3ff"
        }
      }, "\u30C6\u30B9\u30C8")));
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 22,
        padding: "14px 16px",
        borderRadius: 13,
        background: "#141b26",
        border: "1px solid #232d3b"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        fontWeight: 900
      }
    }, "\uD83C\uDFB2 \u30E9\u30F3\u30C0\u30E0\u6F14\u7FD2"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 800,
        letterSpacing: 0.5,
        color: "#9ec3ff",
        background: "#16233a",
        border: "1px solid #9ec3ff44",
        borderRadius: 6,
        padding: "1px 6px"
      }
    }, "\u5FA9\u7FD2")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11.5,
        fontWeight: 600,
        color: "#8794a6",
        marginBottom: 11
      }
    }, "\u5FD8\u308C\u304B\u3051\u305F\u30D6\u30ED\u30C3\u30AF\u3092\u9078\u3093\u3067\u30E9\u30F3\u30C0\u30E0", RANDOM_BLOCK_N, "\u554F\u3002\u8A18\u61B6\u306E\u30E1\u30F3\u30C6\u30CA\u30F3\u30B9\u306B\u3002"), /*#__PURE__*/React.createElement("button", {
      onClick: openBlockRandom,
      className: "secbtn",
      style: {
        width: "100%",
        padding: "11px 0",
        borderRadius: 10,
        fontSize: 13.5,
        fontWeight: 800,
        cursor: "pointer",
        background: "#1a2740",
        border: "1px solid #3f6aa8",
        color: "#9ec3ff"
      }
    }, "\u30D6\u30ED\u30C3\u30AF\u3092\u9078\u3093\u3067\u5FA9\u7FD2\uFF08", RANDOM_BLOCK_N, "\u554F\uFF09")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14,
        padding: "16px 16px 15px",
        borderRadius: 14,
        background: "linear-gradient(180deg,#16231d,#131b26)",
        border: `1px solid ${examMastered ? "#e0a83088" : examComplete ? "#34d39e55" : "#2f6f5c"}`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        fontWeight: 900,
        color: "#5ee0b4"
      }
    }, "\uD83C\uDFAF \u7DCF\u5408\u30C6\u30B9\u30C8\uFF08\u6A21\u8A66\uFF09"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        fontWeight: 800,
        letterSpacing: 0.5,
        color: "#f6c247",
        background: "#2a220e",
        border: "1px solid #e0a83055",
        borderRadius: 6,
        padding: "1px 6px"
      }
    }, "\u4ED5\u4E0A\u3052\u30FB\u672C\u756A\u5F62\u5F0F")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11.5,
        fontWeight: 600,
        color: "#8794a6",
        marginBottom: 12
      }
    }, "\u5168\u7BC4\u56F2\u304B\u3089", EXAM_SIZE, "\u554F\u30E9\u30F3\u30C0\u30E0\u51FA\u984C\u30FB", EXAM_PASS, "\u554F\uFF087\u5272\uFF09\u3067\u5408\u683C\uFF1D\u4FEE\u4E86\u30D0\u30C3\u30B8\uD83C\uDFC5\uFF0F", EXAM_GOLD, "\u554F\u4EE5\u4E0A\u3067\u91D1\uD83E\uDD47"), examStrip(26), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        fontSize: 11.5,
        fontWeight: 700,
        marginTop: 8,
        color: examMastered ? "#f6c247" : examComplete ? "#34d39e" : "#8794a6"
      }
    }, examMastered ? "🎉 完全制覇！" : `修了バッジ ${examSlots.length} / ${EXAM_SLOTS}`), /*#__PURE__*/React.createElement("button", {
      onClick: startExam,
      style: {
        width: "100%",
        marginTop: 13,
        padding: "13px 0",
        borderRadius: 11,
        fontSize: 15,
        fontWeight: 900,
        cursor: "pointer",
        color: "#10141c",
        background: "linear-gradient(90deg,#5ee0b4,#34d39e)",
        border: "none",
        boxShadow: "0 0 20px #34d39e33"
      }
    }, "\uD83C\uDFAF \u6A21\u8A66\u306B\u6311\u6226\uFF08", Math.min(EXAM_SIZE, questions.length), "\u554F\uFF09")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 18,
        justifyContent: "center",
        marginTop: 22,
        paddingBottom: 6
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        if (confirm("バッジ・成績をすべてリセットします（修了バッジも含む）。よろしいですか？")) {
          setRecords({});
          setExamSlots([]);
        }
      },
      style: {
        ...linkBtn,
        color: "#ff8a8a"
      }
    }, "\u6210\u7E3E\u3092\u30EA\u30BB\u30C3\u30C8"))));
  }

  // ════════════════ TESTPICK（テスト範囲をチャンク単位で選ぶ） ════════════════
  if (screen === "testpick") {
    const blk = blocks[secIdx] || {
      no: secIdx + 1,
      kind: "",
      chapSpan: ""
    };
    // 各チャンクの問数（最後のチャンクは端数）
    const chunkSizes = Array.from({
      length: chunkCount
    }, (_, i) => Math.min(PAGE_SIZE, secQuestions.length - i * PAGE_SIZE));
    const selectedCount = [...pickChunks].reduce((s, c) => s + (chunkSizes[c] || 0), 0);
    const allSelected = pickChunks.size === chunkCount;
    const toggleChunk = c => setPickChunks(prev => {
      const n = new Set(prev);
      if (n.has(c)) n.delete(c);else n.add(c);
      return n;
    });
    const toggleAll = () => setPickChunks(allSelected ? new Set() : new Set(Array.from({
      length: chunkCount
    }, (_, k) => k)));
    return /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, styleTag, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 480,
        width: "100%",
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setScreen("home"),
      "aria-label": "\u30DB\u30FC\u30E0\u3078\u623B\u308B",
      className: "iconbtn",
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: "#1b2330",
        border: "1px solid #2a3543",
        color: "#c2cad8",
        cursor: "pointer",
        fontSize: 17,
        lineHeight: 1,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, "\u2190"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.15
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 16,
        fontWeight: 900,
        letterSpacing: 0.5
      }
    }, sectionLabels[secIdx], " \u30C6\u30B9\u30C8"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 700,
        color: "#5b7088"
      }
    }, blk.kind, " \u30FB ", blk.chapSpan)), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 36
      },
      "aria-hidden": "true"
    })), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: "18px 0 12px",
        fontSize: 12.5,
        lineHeight: 1.7,
        color: "#8794a6"
      }
    }, "\u51FA\u984C\u3059\u308B\u7BC4\u56F2\u309210\u554F\u305A\u3064\u9078\u3079\u307E\u3059\u3002", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#9ec3ff",
        fontWeight: 700
      }
    }, "\u5168\u90E8\u3092\u9078\u3093\u30679\u5272\u5408\u683C\u3059\u308B\u3068\u3001\u3053\u306E\u30D6\u30ED\u30C3\u30AF\u5408\u683C\uD83C\uDFC5"), "\u306B\u306A\u308A\u307E\u3059\u3002"), /*#__PURE__*/React.createElement("button", {
      onClick: toggleAll,
      style: {
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 14px",
        marginBottom: 8,
        borderRadius: 11,
        cursor: "pointer",
        background: "#141b26",
        border: "1px solid #2a3543",
        color: "#c2cad8",
        fontSize: 13,
        fontWeight: 800,
        textAlign: "left"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 20,
        height: 20,
        borderRadius: 6,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 13,
        fontWeight: 900,
        background: allSelected ? "#1a2740" : "transparent",
        border: `1px solid ${allSelected ? "#5b9bff" : "#3a4658"}`,
        color: "#9ec3ff"
      }
    }, allSelected ? "✓" : ""), allSelected ? "すべて解除" : "すべて選択"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 7
      }
    }, Array.from({
      length: chunkCount
    }).map((_, i) => {
      const on = pickChunks.has(i);
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        onClick: () => toggleChunk(i),
        "aria-pressed": on,
        "aria-label": `ブロック${blk.no}-${i + 1}（${chunkSizes[i]}問）${on ? "・選択中" : ""}`,
        style: {
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 14px",
          borderRadius: 12,
          cursor: "pointer",
          textAlign: "left",
          background: on ? "#16233a" : "#161d28",
          border: `1px solid ${on ? "#3f6aa8" : "#232d3b"}`,
          color: "inherit",
          transition: "border-color .12s, background .12s"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 22,
          height: 22,
          flex: "0 0 auto",
          borderRadius: 6,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          fontWeight: 900,
          background: on ? "#1a2740" : "transparent",
          border: `1px solid ${on ? "#5b9bff" : "#3a4658"}`,
          color: "#9ec3ff"
        }
      }, on ? "✓" : ""), /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          fontSize: 15,
          fontWeight: 800
        }
      }, blk.no, "-", i + 1, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          fontWeight: 600,
          color: "#5b6878",
          marginLeft: 8
        }
      }, chunkSizes[i], "\u554F")));
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 18,
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: "#8794a6",
        marginBottom: 10
      }
    }, "\u51FA\u984C\u6570 ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 18,
        fontWeight: 900,
        color: selectedCount > 0 ? "#eceff4" : "#5b6878"
      }
    }, selectedCount), " \u554F", allSelected ? "（ブロック全問）" : ""), /*#__PURE__*/React.createElement("button", {
      onClick: startPickTest,
      disabled: selectedCount === 0,
      style: {
        ...primaryBtn("linear-gradient(90deg,#5b9bff,#34d39e)"),
        width: "100%",
        opacity: selectedCount === 0 ? 0.4 : 1,
        cursor: selectedCount === 0 ? "not-allowed" : "pointer"
      }
    }, "\u26A1 \u30C6\u30B9\u30C8\u958B\u59CB\uFF08", selectedCount, "\u554F\uFF09"), /*#__PURE__*/React.createElement("button", {
      onClick: () => setScreen("home"),
      style: {
        ...linkBtn,
        marginTop: 16
      }
    }, "\u30D6\u30ED\u30C3\u30AF\u4E00\u89A7\u3078"))));
  }

  // ════════════════ RANDOMPICK（ランダム演習＝復習用: ブロックを選ぶ） ════════════════
  if (screen === "randompick") {
    return /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, styleTag, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 480,
        width: "100%",
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 6
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setScreen("home"),
      "aria-label": "\u30DB\u30FC\u30E0\u3078\u623B\u308B",
      className: "iconbtn",
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: "#1b2330",
        border: "1px solid #2a3543",
        color: "#c2cad8",
        cursor: "pointer",
        fontSize: 17,
        lineHeight: 1,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, "\u2190"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 16,
        fontWeight: 900,
        letterSpacing: 0.5
      }
    }, "\uD83C\uDFB2 \u30E9\u30F3\u30C0\u30E0\u6F14\u7FD2\uFF08\u5FA9\u7FD2\uFF09"), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 36
      },
      "aria-hidden": "true"
    })), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: "18px 0 12px",
        fontSize: 12.5,
        lineHeight: 1.7,
        color: "#8794a6"
      }
    }, "\u5FD8\u308C\u304B\u3051\u305F\u30D6\u30ED\u30C3\u30AF\u3092\u9078\u3076\u3068\u3001\u305D\u306E\u4E2D\u304B\u3089", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#9ec3ff",
        fontWeight: 700
      }
    }, "\u30E9\u30F3\u30C0\u30E0", RANDOM_BLOCK_N, "\u554F"), "\u3092\u30B7\u30E3\u30C3\u30D5\u30EB\u3057\u3066\u51FA\u984C\u3057\u307E\u3059\u3002", /*#__PURE__*/React.createElement("br", null), "\u30D0\u30C3\u30B8\u5224\u5B9A\u306F\u306A\u3057\u30FB\u8A18\u61B6\u30E1\u30F3\u30C6\u30CA\u30F3\u30B9\u7528\u3067\u3059\u3002"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        fontWeight: 800,
        letterSpacing: 2,
        color: "#5b7088",
        margin: "6px 0 10px"
      }
    }, "\u5FA9\u7FD2\u3059\u308B\u30D6\u30ED\u30C3\u30AF\u3092\u9078\u3076"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, sections.map((sec, i) => {
      const blk = blocks[i] || {
        no: i + 1,
        kind: ""
      };
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        onClick: () => startRandom(i, RANDOM_BLOCK_N),
        className: "secbtn",
        style: {
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "13px 14px",
          borderRadius: 12,
          cursor: "pointer",
          background: "#141b26",
          border: "1px solid #2a3543",
          color: "#eceff4",
          textAlign: "left",
          width: "100%"
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 28,
          height: 28,
          flex: "0 0 auto",
          borderRadius: 8,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          fontWeight: 800,
          background: "#1a2740",
          border: "1px solid #3f6aa8",
          color: "#9ec3ff"
        }
      }, blk.no), /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          minWidth: 0,
          fontSize: 14.5,
          fontWeight: 800
        }
      }, sectionLabels[i]), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11.5,
          fontWeight: 800,
          color: "#5ee0b4",
          whiteSpace: "nowrap"
        }
      }, "\uD83C\uDFB2 ", Math.min(RANDOM_BLOCK_N, sec.length), "\u554F"));
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => setScreen("home"),
      style: {
        ...linkBtn,
        display: "block",
        margin: "20px auto 0"
      }
    }, "\u30DB\u30FC\u30E0\u3078")));
  }

  // ════════════════ STUDY（暗記: 10覚える→10テスト の繰り返し） ════════════════
  if (screen === "study") {
    // 暗記内テストの結果
    if (studySub === "quizdone") {
      const s = quizScore || {
        correct: 0,
        total: 0
      };
      const isLast = studyChunk + 1 >= chunkCount;
      const perfect = s.total > 0 && s.correct === s.total;
      const misses = (studyProgress[secIdx] || {})[studyChunk] || []; // この回で一発正解できなかった問題ID
      const remaining = chunkCount - (studyChunk + 1); // このブロックで残っているセット数
      return /*#__PURE__*/React.createElement("div", {
        style: wrap
      }, styleTag, /*#__PURE__*/React.createElement("div", {
        style: {
          maxWidth: 460,
          width: "100%",
          textAlign: "center",
          paddingTop: 30
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13,
          letterSpacing: 3,
          opacity: 0.6
        }
      }, sectionLabels[secIdx], " \u30FB \u30BB\u30C3\u30C8 ", studyChunk + 1, " / ", chunkCount), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 54,
          fontWeight: 900,
          margin: "10px 0 0",
          color: perfect ? "#8ef0cf" : "#34d39e"
        }
      }, s.correct, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 22,
          opacity: 0.7
        }
      }, " / ", s.total)), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13,
          opacity: 0.6,
          marginTop: 2
        }
      }, perfect ? "全問正解 ✓" : "正解"), /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 20,
          padding: "12px 14px",
          borderRadius: 12,
          background: "#141b26",
          border: "1px solid #232d3b"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12.5,
          fontWeight: 800,
          color: "#c2cad8"
        }
      }, sectionLabels[secIdx], "\uFF1A", /*#__PURE__*/React.createElement("span", {
        style: {
          color: "#34d39e"
        }
      }, setDoneCount(secIdx)), " / ", chunkCount, " \u30BB\u30C3\u30C8\u5B8C\u4E86"), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          justifyContent: "center",
          gap: 6,
          marginTop: 8
        }
      }, setDots(secIdx))), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginTop: 22
        }
      }, misses.length > 0 && /*#__PURE__*/React.createElement("button", {
        onClick: startChunkMisses,
        style: primaryBtn("linear-gradient(90deg,#e0a830,#f6c247)")
      }, "\uD83D\uDD01 \u30DF\u30B9\u306B\u6311\u6226\uFF08", misses.length, "\u554F\uFF09"), !isLast ?
      /*#__PURE__*/
      /* 前進導線は常に目立つ primary。残りセット数を明示して“終わった誤解”を防ぐ */
      React.createElement("button", {
        onClick: () => {
          setStudyChunk(c => c + 1);
          setStudySub("learn");
        },
        style: primaryBtn("linear-gradient(90deg,#5b9bff,#34d39e)")
      }, "\u6B21\u306E\u30BB\u30C3\u30C8\u3078\uFF08\u6B8B\u308A", remaining, "\uFF09\u2192") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13.5,
          fontWeight: 800,
          color: "#8ef0cf",
          marginTop: 2
        }
      }, "\uD83C\uDF89 \u6700\u5F8C\u306E\u30BB\u30C3\u30C8\uFF01\u4ED5\u4E0A\u3052\u306B\u30D6\u30ED\u30C3\u30AF\u30C6\u30B9\u30C8\u3067\u529B\u8A66\u3057"), /*#__PURE__*/React.createElement("button", {
        onClick: () => startTest(secIdx),
        style: primaryBtn("linear-gradient(90deg,#34d39e,#8ef0cf)")
      }, "\u26A1 \u30D6\u30ED\u30C3\u30AF\u30C6\u30B9\u30C8\uFF08", secQuestions.length, "\u554F\uFF09")), /*#__PURE__*/React.createElement("button", {
        onClick: () => setStudySub("learn"),
        style: ghostBtn
      }, "\u899A\u3048\u308B\u753B\u9762\u306B\u623B\u308B"), /*#__PURE__*/React.createElement("button", {
        onClick: () => setScreen("home"),
        style: {
          ...linkBtn,
          marginTop: 6
        }
      }, "\u30D6\u30ED\u30C3\u30AF\u4E00\u89A7\u3078"))));
    }
    // learn: 現在の10問を覚える
    return /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, styleTag, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 560,
        width: "100%",
        paddingBottom: 92
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setScreen("home"),
      "aria-label": "\u30DB\u30FC\u30E0\u3078\u623B\u308B",
      className: "iconbtn",
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: "#1b2330",
        border: "1px solid #2a3543",
        color: "#c2cad8",
        cursor: "pointer",
        fontSize: 17,
        lineHeight: 1,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, "\u2190"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        lineHeight: 1.1
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 9,
        fontWeight: 700,
        letterSpacing: 3,
        color: "#5b7088"
      }
    }, "BLOCK"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 17,
        fontWeight: 900,
        letterSpacing: 0.5
      }
    }, (blocks[secIdx] || {}).no ?? secIdx + 1)), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 36
      },
      "aria-hidden": "true"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "baseline",
        justifyContent: "space-between",
        marginBottom: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: 800,
        color: "#c2cad8"
      }
    }, "\u899A\u3048\u308B \u30FB \u30BB\u30C3\u30C8 ", studyChunk + 1, " ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "#5b6878",
        fontWeight: 700
      }
    }, "/ ", chunkCount)), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        fontWeight: 700,
        color: "#5b7088"
      }
    }, "\u5B8C\u4E86 ", setDoneCount(secIdx), " / ", chunkCount)), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 6,
        borderRadius: 999,
        background: "#1b2330",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: "100%",
        width: `${Math.round(setDoneCount(secIdx) / chunkCount * 100)}%`,
        background: "linear-gradient(90deg,#34d39e,#8ef0cf)",
        borderRadius: 999,
        transition: "width .25s"
      }
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "inline-flex",
        gap: 4,
        padding: 4,
        marginTop: 14,
        marginBottom: 4,
        background: "#141b26",
        border: "1px solid #232d3b",
        borderRadius: 999
      }
    }, Array.from({
      length: chunkCount
    }).map((_, i) => {
      const cur = i === studyChunk;
      const m = (studyProgress[secIdx] || {})[i]; // undefined=未挑戦 / []=完了 / [..]=ミス残り
      const done = m && m.length === 0; // 全問正解で学習完了
      const partial = m && m.length > 0; // 挑戦したがミスが残っている
      return /*#__PURE__*/React.createElement("button", {
        key: i,
        onClick: () => {
          setStudyChunk(i);
          setStudySub("learn");
        },
        style: {
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          minWidth: 54,
          padding: "7px 14px",
          fontSize: 14,
          fontWeight: 800,
          borderRadius: 999,
          cursor: "pointer",
          border: "none",
          color: cur ? "#0e1420" : done ? "#34d39e" : partial ? "#f6c247" : "#8b97a8",
          background: cur ? "linear-gradient(90deg,#5b9bff,#7fb6ff)" : "transparent",
          boxShadow: cur ? "0 2px 10px #5b9bff55" : "none",
          transition: "background .15s, color .15s"
        }
      }, secIdx + 1, "-", i + 1, done && /*#__PURE__*/React.createElement("span", {
        "aria-label": "\u5B66\u7FD2\u5B8C\u4E86",
        style: {
          fontSize: 13,
          fontWeight: 900,
          color: cur ? "#0e1420" : "#34d39e"
        }
      }, "\u2713"), partial && /*#__PURE__*/React.createElement("span", {
        "aria-label": `ミス残り${m.length}問`,
        style: {
          minWidth: 16,
          height: 16,
          padding: "0 4px",
          boxSizing: "border-box",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 99,
          fontSize: 10,
          fontWeight: 900,
          lineHeight: 1,
          color: cur ? "#0e1420" : "#f6c247",
          background: cur ? "#f6c247" : "#3a2f0e",
          border: `1px solid ${cur ? "#f6c247" : "#f6c24766"}`
        }
      }, m.length));
    })), /*#__PURE__*/React.createElement("div", {
      className: "card-in",
      style: {
        marginTop: 14
      }
    }, chunkQs.map(q => /*#__PURE__*/React.createElement(StudyCard, {
      key: q.id,
      q: q,
      mono: mono
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 30,
        pointerEvents: "none",
        padding: "16px 16px calc(16px + env(safe-area-inset-bottom))",
        background: "linear-gradient(180deg, transparent, #0d1117 34%)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 560,
        margin: "0 auto",
        pointerEvents: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 8
      }
    }, ((studyProgress[secIdx] || {})[studyChunk] || []).length > 0 && /*#__PURE__*/React.createElement("button", {
      onClick: startChunkMisses,
      style: {
        width: "100%",
        padding: "12px",
        fontSize: 15,
        fontWeight: 800,
        borderRadius: 13,
        cursor: "pointer",
        color: "#ffe9b8",
        border: "1px solid #f6c24766",
        background: "linear-gradient(180deg,#2a2410,#1c1808)"
      }
    }, "\uD83D\uDD01 \u30DF\u30B9\u306B\u6311\u6226\uFF08", ((studyProgress[secIdx] || {})[studyChunk] || []).length, "\u554F\uFF09"), /*#__PURE__*/React.createElement("button", {
      onClick: startChunkQuiz,
      style: {
        width: "100%",
        padding: "17px",
        fontSize: 18,
        fontWeight: 900,
        border: "none",
        borderRadius: 16,
        cursor: "pointer",
        color: "#10141c",
        background: "linear-gradient(90deg,#34d39e,#8ef0cf)",
        boxShadow: "0 6px 26px #34d39e55"
      }
    }, "\u26A1 \u3053\u306E", chunkQs.length, "\u554F\u3092\u30C6\u30B9\u30C8"))));
  }

  // ════════════════ TEST（テスト/暗記内チェック 共通ランナー） ════════════════
  if (screen === "test") {
    const q = testQueue[testPos];
    if (!q) return /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, styleTag);
    const qTotal = testQueue.length;
    const isSection = testMode === "section";
    const isReview = testMode === "review";
    const isRandom = testMode === "random";
    const isExam = testMode === "exam";
    const runTitle = isSection ? `${sectionLabels[secIdx]} テスト` : isExam ? "🎯 総合テスト（模試）" : isReview ? "🔁 間違えた問題に挑戦" : isRandom ? `🎲 ${randomLabel} ランダム` : `第${studyChunk + 1}セット チェック`;
    return /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, styleTag, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 560,
        width: "100%",
        display: "flex",
        flexDirection: "column",
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: 12,
        opacity: 0.75
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        if (isRandom) openBlockRandom();else if (isSection || isReview || isExam) setScreen("home");else {
          setStudySub("learn");
          setScreen("study");
        }
      },
      style: {
        background: "none",
        border: "none",
        color: "#8b97a8",
        cursor: "pointer",
        fontSize: 13
      }
    }, "\u2190 \u4E2D\u65AD"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 700
      }
    }, runTitle), /*#__PURE__*/React.createElement("span", null, testPos + 1, " / ", qTotal)), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 6,
        background: "#1a2230",
        borderRadius: 99,
        overflow: "hidden",
        marginTop: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${testPos / qTotal * 100}%`,
        height: "100%",
        background: "linear-gradient(90deg,#5b9bff,#34d39e)",
        transition: "width .3s"
      }
    })), /*#__PURE__*/React.createElement("div", {
      className: phase === "reveal" && !lastOk ? "shake" : "",
      style: {
        marginTop: 16,
        background: "linear-gradient(180deg,#1b2330,#141a24)",
        border: `1.5px solid ${phase === "reveal" ? lastOk ? "#2faf86" : "#d9636e" : "#2a3543"}`,
        borderRadius: 18,
        padding: "22px 20px",
        boxShadow: phase === "reveal" && !lastOk ? `0 0 12px #d9636e1c` : "none",
        transition: "border-color .2s, box-shadow .2s"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 10,
        fontSize: 11,
        opacity: 0.5
      }
    }, /*#__PURE__*/React.createElement("span", null, "#", q.id, "\u30FB", q.source), /*#__PURE__*/React.createElement("span", null, q.type === "fill" ? "記述で入力" : q.type === "multi" ? `${q.selectCount}つ選ぶ` : "1つ選ぶ")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        fontWeight: 700,
        lineHeight: 1.65,
        whiteSpace: "pre-wrap"
      }
    }, q.question), phase === "reveal" && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 16,
        borderTop: "1px solid #2a3543",
        paddingTop: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        fontWeight: 900,
        marginBottom: 10,
        color: lastOk ? "#34d39e" : "#ff6b6b"
      }
    }, lastOk ? "✓ 正解" : "✕ 不正解"), q.type !== "fill" ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 6
      }
    }, q.choices.map(c => {
      const correct = q.answer.includes(c.label);
      const picked = Array.isArray(lastInput) && lastInput.includes(c.label);
      const k = q.answer.indexOf(c.label);
      const hint = k >= 0 && q.answerHints && q.answerHints[k] ? [q.answerHints[k]] : [];
      return /*#__PURE__*/React.createElement("div", {
        key: c.label,
        style: {
          display: "flex",
          gap: 10,
          alignItems: "baseline",
          padding: "8px 11px",
          borderRadius: 9,
          background: correct ? "#14271f" : "transparent",
          border: `1px solid ${correct ? "#34d39e66" : picked ? "#ff6b6b66" : "#232d3b"}`
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 11,
          fontWeight: 800,
          minWidth: 14,
          textAlign: "center",
          color: correct ? "#34d39e" : picked ? "#ff8a8a" : "#555"
        }
      }, c.label), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 15,
          fontFamily: mono,
          lineHeight: 1.5,
          flex: 1,
          color: correct ? "#eceff4" : "#8b97a8"
        }
      }, correct ? /*#__PURE__*/React.createElement(Highlight, {
        text: c.text,
        keys: hint,
        color: "#f6c247",
        on: true,
        variant: "marker"
      }) : c.text), picked && !correct && /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 10,
          color: "#ff8a8a",
          whiteSpace: "nowrap"
        }
      }, "\u3042\u306A\u305F\u306E\u56DE\u7B54"));
    })) : /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        opacity: 0.5,
        marginBottom: 4
      }
    }, "\u7B54\u3048"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 17,
        fontWeight: 800,
        color: "#eceff4",
        lineHeight: 1.6,
        fontFamily: mono
      }
    }, (q.answerTexts && q.answerTexts.length ? q.answerTexts : q.answer).map((t, i) => /*#__PURE__*/React.createElement("div", {
      key: i
    }, /*#__PURE__*/React.createElement(Highlight, {
      text: t,
      keys: q.answerHints && q.answerHints[i] ? [q.answerHints[i]] : [],
      color: "#f6c247",
      on: true,
      variant: "marker"
    })))), !lastOk && lastInput ? /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "#ff8a8a",
        marginTop: 6
      }
    }, "\u3042\u306A\u305F\u306E\u56DE\u7B54: ", String(lastInput)) : null), q.mnemonic && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 12,
        fontSize: 13,
        color: "#ffd27a",
        background: "#2a2410",
        border: "1px solid #4a3f14",
        borderRadius: 10,
        padding: "8px 12px",
        lineHeight: 1.6
      }
    }, "\uD83D\uDCA1 ", q.mnemonic))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 14
      }
    }, phase === "answer" ? /*#__PURE__*/React.createElement(React.Fragment, null, q.type === "single" && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 9
      }
    }, q.choices.map(c => /*#__PURE__*/React.createElement("button", {
      key: c.label,
      className: "choice",
      onClick: () => submitAnswer([c.label]),
      style: choiceRow("#1b2330", "#2a3543")
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 11,
        opacity: 0.3,
        minWidth: 16,
        textAlign: "center"
      }
    }, c.label), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 16,
        fontFamily: mono,
        lineHeight: 1.5
      }
    }, c.text)))), q.type === "multi" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 9
      }
    }, q.choices.map(c => {
      const on = multiSel.includes(c.label);
      return /*#__PURE__*/React.createElement("button", {
        key: c.label,
        className: "choice",
        onClick: () => setMultiSel(s => on ? s.filter(x => x !== c.label) : [...s, c.label]),
        style: choiceRow(on ? "#2a3f6e" : "#1b2330", on ? "#5b9bff" : "#2a3543")
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 16,
          fontWeight: 900,
          color: on ? "#5b9bff" : "#444",
          minWidth: 22,
          textAlign: "center"
        }
      }, on ? "✓" : "○"), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 16,
          fontFamily: mono,
          lineHeight: 1.5
        }
      }, c.text));
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => multiSel.length && submitAnswer(multiSel),
      disabled: !multiSel.length,
      style: {
        ...primaryBtn("linear-gradient(90deg,#5b9bff,#34d39e)"),
        width: "100%",
        marginTop: 10,
        opacity: multiSel.length ? 1 : 0.4
      }
    }, "\u6C7A\u5B9A\uFF08", multiSel.length, "/", q.selectCount, "\uFF09")), q.type === "fill" && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("input", {
      value: fillVal,
      onChange: e => setFillVal(e.target.value),
      onKeyDown: e => {
        if (e.key === "Enter" && fillVal.trim()) {
          e.preventDefault();
          e.stopPropagation();
          submitAnswer(fillVal);
        }
      },
      placeholder: "\u7B54\u3048\u3092\u5165\u529B",
      spellCheck: false,
      autoFocus: true,
      style: {
        flex: 1,
        padding: "14px 16px",
        background: "#1b2330",
        color: "#eceff4",
        border: "1px solid #2a3543",
        borderRadius: 12,
        fontFamily: mono,
        fontSize: 16,
        outline: "none"
      }
    }), /*#__PURE__*/React.createElement("button", {
      onClick: () => fillVal.trim() && submitAnswer(fillVal),
      style: primaryBtn("linear-gradient(90deg,#5b9bff,#34d39e)")
    }, "\u6C7A\u5B9A"))) : testMode === "study" && !lastOk ?
    /*#__PURE__*/
    /* 暗記10問テストで不正解のときは「次へ」を出さず、正解するまで「もう一度チャレンジ」だけ（採点は最初の不正解のまま）。学習動線の制御。 */
    React.createElement("button", {
      onClick: retryQuestion,
      style: {
        width: "100%",
        padding: "13px",
        fontSize: 15,
        fontWeight: 800,
        border: "1px solid #3f6aa8",
        borderRadius: 12,
        cursor: "pointer",
        color: "#dbe8ff",
        background: "linear-gradient(180deg,#27406b,#1d3052)"
      }
    }, "\uD83D\uDD01 \u3082\u3046\u4E00\u5EA6\u30C1\u30E3\u30EC\u30F3\u30B8\uFF08Enter\uFF09") :
    /*#__PURE__*/
    /* 次へは主張を抑える（彩度/サイズを下げ、問題文と黄マーカーが一番目立つように） */
    React.createElement("button", {
      onClick: nextTest,
      style: {
        width: "100%",
        padding: "13px",
        fontSize: 15,
        fontWeight: 800,
        border: "1px solid #2f7a66",
        borderRadius: 12,
        cursor: "pointer",
        color: "#dff5ec",
        background: "linear-gradient(180deg,#235d4d,#1b463b)"
      }
    }, testPos + 1 >= qTotal ? isSection ? "結果を見る（Enter）" : "採点する（Enter）" : "次へ →（Enter）"))));
  }

  // ════════════════ RESULT（結果） ════════════════
  if (screen === "result") {
    const s = lastScore || {
      correct: 0,
      total: 0,
      pct: 0,
      badge: false
    };
    if (s.exam) {
      // 総合テスト（模試）の結果
      const need = Math.max(0, EXAM_PASS - s.correct);
      return /*#__PURE__*/React.createElement("div", {
        style: wrap
      }, styleTag, /*#__PURE__*/React.createElement("div", {
        style: {
          maxWidth: 460,
          width: "100%",
          textAlign: "center",
          paddingTop: 30
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13,
          letterSpacing: 3,
          opacity: 0.6
        }
      }, "\uD83C\uDFAF \u7DCF\u5408\u30C6\u30B9\u30C8\uFF08\u6A21\u8A66\uFF09\u306E\u7D50\u679C"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 64,
          fontWeight: 900,
          lineHeight: 1.1,
          margin: "10px 0 0",
          color: s.pass ? s.gold ? "#f6c247" : "#34d39e" : "#c2cad8",
          textShadow: s.pass ? s.gold ? "0 0 30px #f6c24766" : "0 0 28px #34d39e55" : "none"
        }
      }, s.correct, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 24,
          opacity: 0.7
        }
      }, " / ", s.total)), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 14,
          opacity: 0.6,
          marginTop: 2
        }
      }, "\u6B63\u89E3\uFF08", s.pct, "%\uFF09\u30FB\u5408\u683C\u30E9\u30A4\u30F3 ", EXAM_PASS, "\u554F"), s.pass ? /*#__PURE__*/React.createElement("div", {
        className: "card-in",
        style: {
          marginTop: 18
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 46
        }
      }, s.gold ? "🥇" : "🏅"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 18,
          fontWeight: 900,
          color: s.gold ? "#f6c247" : "#34d39e",
          marginTop: 2
        }
      }, s.gold ? "金の修了バッジ獲得！" : "合格・修了バッジ獲得！"), s.gold && /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          opacity: 0.75,
          marginTop: 4
        }
      }, EXAM_GOLD, "\u554F\u4EE5\u4E0A\u306E\u8C6A\u83EF\u30D0\u30C3\u30B8 \u2728")) : /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 18
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 20,
          fontWeight: 900,
          color: "#f6c247"
        }
      }, "\u4E0D\u5408\u683C"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13,
          opacity: 0.6,
          marginTop: 6,
          lineHeight: 1.7
        }
      }, "\u3042\u3068", need, "\u554F\u3067\u5408\u683C\uFF08", EXAM_PASS, "\u554F\uFF1D7\u5272\uFF09\u3002")), /*#__PURE__*/React.createElement("div", {
        style: {
          marginTop: 22,
          padding: "14px",
          borderRadius: 13,
          background: "#141b26",
          border: "1px solid #232d3b"
        }
      }, examStrip(28), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 12,
          fontWeight: 700,
          marginTop: 9,
          color: examMastered ? "#f6c247" : examComplete ? "#34d39e" : "#8794a6"
        }
      }, examMastered ? "🎉 完全制覇！" : `修了バッジ ${examSlots.length} / ${EXAM_SLOTS}`)), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginTop: 24
        }
      }, /*#__PURE__*/React.createElement("button", {
        onClick: startExam,
        style: primaryBtn("linear-gradient(90deg,#5ee0b4,#34d39e)")
      }, "\uD83C\uDFAF \u3082\u3046\u4E00\u5EA6 \u7DCF\u5408\u30C6\u30B9\u30C8"), /*#__PURE__*/React.createElement("button", {
        onClick: () => setScreen("home"),
        style: ghostBtn
      }, "\u30DB\u30FC\u30E0\u3078"))));
    }
    if (s.review) {
      // 間違えた問題の復習結果
      const remain = wrongList.length;
      return /*#__PURE__*/React.createElement("div", {
        style: wrap
      }, styleTag, /*#__PURE__*/React.createElement("div", {
        style: {
          maxWidth: 460,
          width: "100%",
          textAlign: "center",
          paddingTop: 34
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13,
          letterSpacing: 3,
          opacity: 0.6
        }
      }, "\uD83D\uDD01 \u5FA9\u7FD2\u306E\u7D50\u679C"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 60,
          fontWeight: 900,
          lineHeight: 1.1,
          margin: "10px 0 0",
          color: "#34d39e"
        }
      }, s.correct, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 22,
          opacity: 0.7
        }
      }, " / ", s.total)), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 14,
          opacity: 0.6,
          marginTop: 2
        }
      }, "\u6B63\u89E3"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 14,
          marginTop: 18,
          lineHeight: 1.7,
          color: remain === 0 ? "#34d39e" : "#c2cad8"
        }
      }, remain === 0 ? "🎉 苦手をすべてクリア！" : `残り苦手 ${remain}問`), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginTop: 26
        }
      }, remain > 0 && /*#__PURE__*/React.createElement("button", {
        onClick: startReview,
        style: primaryBtn("linear-gradient(90deg,#5b9bff,#34d39e)")
      }, "\u3082\u3046\u4E00\u5EA6 \u9593\u9055\u3048\u305F\u554F\u984C\u306B\u6311\u6226"), /*#__PURE__*/React.createElement("button", {
        onClick: () => setScreen("home"),
        style: ghostBtn
      }, "\u30DB\u30FC\u30E0\u3078"))));
    }
    if (s.random) {
      // ランダム演習の結果（バッジ無し）
      const pass = s.pct >= PASS_PCT;
      return /*#__PURE__*/React.createElement("div", {
        style: wrap
      }, styleTag, /*#__PURE__*/React.createElement("div", {
        style: {
          maxWidth: 460,
          width: "100%",
          textAlign: "center",
          paddingTop: 34
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13,
          letterSpacing: 3,
          opacity: 0.6
        }
      }, "\uD83C\uDFB2 ", s.label, " \u30E9\u30F3\u30C0\u30E0\u306E\u7D50\u679C"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 64,
          fontWeight: 900,
          lineHeight: 1.1,
          margin: "10px 0 0",
          color: pass ? "#34d39e" : "#c2cad8",
          textShadow: pass ? "0 0 28px #34d39e55" : "none"
        }
      }, s.pct, /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 26
        }
      }, "%")), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 14,
          opacity: 0.6,
          marginTop: 2
        }
      }, s.correct, " / ", s.total, " \u554F\u6B63\u89E3"), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginTop: 26
        }
      }, s.missed && s.missed.length > 0 && /*#__PURE__*/React.createElement("button", {
        onClick: () => startRandomMisses(s.missed),
        style: primaryBtn("linear-gradient(90deg,#e0a830,#f6c247)")
      }, "\uD83D\uDD01 \u3053\u306E\u6F14\u7FD2\u306E\u30DF\u30B9\u306B\u6311\u6226\uFF08", s.missed.length, "\u554F\uFF09"), /*#__PURE__*/React.createElement("button", {
        onClick: openBlockRandom,
        style: primaryBtn("linear-gradient(90deg,#5b9bff,#34d39e)")
      }, "\uD83C\uDFB2 \u3082\u3046\u4E00\u5EA6\u30E9\u30F3\u30C0\u30E0\uFF08\u30D6\u30ED\u30C3\u30AF\u3092\u9078\u3076\uFF09"), /*#__PURE__*/React.createElement("button", {
        onClick: () => setScreen("home"),
        style: ghostBtn
      }, "\u30DB\u30FC\u30E0\u3078"))));
    }
    return /*#__PURE__*/React.createElement("div", {
      style: wrap
    }, styleTag, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 460,
        width: "100%",
        textAlign: "center",
        paddingTop: 30
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        letterSpacing: 4,
        opacity: 0.6
      }
    }, sectionLabels[secIdx], " \u7D50\u679C", s.full ? "" : "（範囲選択）"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 64,
        fontWeight: 900,
        lineHeight: 1.1,
        margin: "10px 0 0",
        color: s.pass ? "#34d39e" : "#c2cad8",
        textShadow: s.pass ? "0 0 28px #34d39e55" : "none"
      }
    }, s.pct, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 26
      }
    }, "%")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        opacity: 0.6,
        marginTop: 2
      }
    }, s.correct, " / ", s.total, " \u554F\u6B63\u89E3"), s.badge ?
    /*#__PURE__*/
    /* ブロック全問を選択して合格＝🏅ブロック合格 */
    React.createElement("div", {
      className: "card-in",
      style: {
        fontSize: 44,
        marginTop: 18
      }
    }, "\uD83C\uDFC5", /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 900,
        color: "#34d39e",
        marginTop: 4
      }
    }, "\u30D6\u30ED\u30C3\u30AF\u5408\u683C\uFF01")) : s.pass ?
    /*#__PURE__*/
    /* 合格ラインは超えたが、部分選択なのでブロック合格(🏅)ではない */
    React.createElement("div", {
      className: "card-in",
      style: {
        marginTop: 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 22,
        fontWeight: 900,
        color: "#34d39e"
      }
    }, "\u2713 \u5408\u683C"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        opacity: 0.7,
        marginTop: 6,
        lineHeight: 1.7
      }
    }, "\u5168\u30C1\u30E3\u30F3\u30AF\u3092\u9078\u3093\u3067\u5408\u683C\u3059\u308B\u3068", /*#__PURE__*/React.createElement("br", null), "\u30D6\u30ED\u30C3\u30AF\u5408\u683C\uD83C\uDFC5\u306B\u306A\u308A\u307E\u3059\u3002")) : /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        fontWeight: 900,
        color: "#f6c247"
      }
    }, "\u4E0D\u5408\u683C"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        opacity: 0.6,
        marginTop: 6,
        lineHeight: 1.7
      }
    }, "\u3042\u3068", Math.max(1, Math.ceil(s.total * PASS_PCT / 100) - s.correct), "\u554F\u3067\u5408\u683C\uFF08", PASS_PCT, "%\uFF09\u3002", /*#__PURE__*/React.createElement("br", null), "\u899A\u3048\u76F4\u3057\u3066\u3082\u3046\u4E00\u5EA6\u3002")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10,
        marginTop: 26
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => openTestPick(secIdx),
      style: primaryBtn("linear-gradient(90deg,#5b9bff,#34d39e)")
    }, "\u3082\u3046\u4E00\u5EA6\u30C6\u30B9\u30C8"), /*#__PURE__*/React.createElement("button", {
      onClick: () => openStudy(secIdx),
      style: ghostBtn
    }, "\u899A\u3048\u76F4\u3059")), /*#__PURE__*/React.createElement("button", {
      onClick: () => setScreen("home"),
      style: {
        ...linkBtn,
        marginTop: 18
      }
    }, "\u30D6\u30ED\u30C3\u30AF\u4E00\u89A7\u3078")));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: wrap
  }, styleTag);
}

// 小さめのカプセル型ボタン（セクション行の覚える/テスト）
function pill(c) {
  return {
    flex: "0 0 auto",
    background: "transparent",
    border: `1px solid ${c}66`,
    color: c,
    padding: "8px 13px",
    borderRadius: 99,
    fontSize: 13,
    fontWeight: 800,
    cursor: "pointer",
    whiteSpace: "nowrap"
  };
}
const subBtn = {
  background: "transparent",
  border: "1px solid #2f3a49",
  color: "#c2cad8",
  padding: "9px 14px",
  borderRadius: 10,
  fontSize: 13,
  cursor: "pointer"
};
const linkBtn = {
  background: "none",
  border: "none",
  color: "#8b97a8",
  cursor: "pointer",
  fontSize: 12,
  padding: 0,
  textDecoration: "underline"
};
const ghostBtn = {
  padding: "16px 22px",
  fontSize: 15,
  fontWeight: 700,
  color: "#c2cad8",
  background: "transparent",
  border: "1px solid #2f3a49",
  borderRadius: 14,
  cursor: "pointer"
};
function primaryBtn(grad) {
  return {
    flex: 1,
    padding: "16px",
    fontSize: 16,
    fontWeight: 800,
    color: "#10141c",
    background: grad,
    border: "none",
    borderRadius: 14,
    cursor: "pointer",
    boxShadow: "0 0 22px #5b9bff44"
  };
}
function choiceRow(bg, bd) {
  return {
    display: "flex",
    alignItems: "center",
    gap: 14,
    textAlign: "left",
    padding: "16px 18px",
    background: bg,
    border: `2px solid ${bd}`,
    borderRadius: 16,
    cursor: "pointer",
    color: "#fff",
    transition: "transform .08s, background .15s, border .15s"
  };
}
ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
