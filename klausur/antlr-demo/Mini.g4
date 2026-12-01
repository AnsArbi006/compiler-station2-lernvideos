grammar Mini;

start : expr EOF ;
expr  : atom ('+' atom)* ;
atom  : INT          #num
      | '(' expr ')' #group
      ;

INT : [0-9]+ ;
WS  : [ \t\r\n]+ -> skip ;
