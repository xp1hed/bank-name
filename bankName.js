	var getBankName = function(bankCd){
		var text = '';

		switch (bankCd) {
			case '002': text = '산업'; break;
			case '003': text = '기업'; break;
			case '004': text = '국민'; break;
			case '007': text = '수협'; break;
			case '011': text = '농협'; break;
			case '012': text = '지역농축협'; break;
			case '020': text = '우리'; break;
			case '023': text = '제일'; break;
			case '027': text = '한국씨티'; break;
			case '031': text = '대구'; break;
			case '032': text = '부산'; break;
			case '034': text = '광주'; break;
			case '035': text = '제주'; break;
			case '037': text = '전북'; break;
			case '039': text = '경남'; break;
			case '045': text = '새마을'; break;
			case '048': text = '신협'; break;
			case '050': text = '저축은행'; break;
			case '057': text = '제이피모간체이스'; break;
			case '060': text = 'BOA'; break;
			case '062': text = '중국공상'; break;
			case '064': text = '산림조합중앙'; break;
            case '071': text = '우체국'; break;
			case '081': text = 'KEB하나'; break;
			case '088': text = '신한'; break;
			case '089': text = '케이뱅크'; break;
			case '090': text = '카카오뱅크'; break;
			case '092': text = '토스뱅크'; break;
			case '209': text = '유안타증권'; break;
			case '218': text = 'KB증권'; break;
			case '238': text = '미래에셋대우'; break;
			case '240': text = '삼성증권'; break;
			case '243': text = '한국투자증권'; break;
			case '247': text = 'NH투자증권'; break;
			case '262': text = '하이투자증권'; break;
			case '263': text = '현대차증권'; break;
			case '266': text = '에스케이증권'; break;
			case '267': text = '대신증권'; break;
			case '269': text = '한화증권'; break;
			case '270': text = '한화대투증권'; break;
			case '271': text = '토스증권'; break;
			case '278': text = '신한금융투자'; break;
			case '279': text = 'DB금융투자'; break;
			case '280': text = '유진투자증권'; break;
			case '287': text = '메리츠증권'; break;
			case '290': text = '부국증권'; break;
			case '291': text = '신영증권'; break;
		}

		return text;
	};