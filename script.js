/* ==========================================================================
   Purrsonality Quiz — โค้ด JavaScript หลัก (เวอร์ชันภาษาไทย)
   ใช้ร่วมกันทั้ง 4 หน้า: index.html, quiz.html, result.html และ teacher.html
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. ข้อมูลโปรไฟล์น้องแมว คำถาม 15 ข้อ และข้อมูลตัวอย่าง
     ------------------------------------------------------------------------ */
  var CAT_PROFILES = {
    orange: {
      id: 'orange',
      name: 'แมวส้ม',
      headline: 'คุณคือแมวส้ม — ร่าเริง เข้ากับคนง่าย ขี้เล่น และเต็มไปด้วยพลังบวก',
      description: 'คุณเติมบรรยากาศอบอุ่นให้ทุกกิจกรรมในห้องเรียน ชอบเรียนรู้ผ่านเกมและการทำงานเป็นทีม และมักชวนเพื่อน ๆ สนุกกับการตั้งคำถามใหม่ ๆ อยู่เสมอ',
      image: 'assets/orange-cat.png',
      alt: 'มาสคอตแมวส้มกำลังโบกมือทักทายอย่างร่าเริง',
      pillClass: 'pill-orange',
      themeClass: 'theme-orange',
      approachTags: ['เกมกลุ่มลงมือทำ', 'จับคู่คุยแลกเปลี่ยน', 'กิจกรรมทีมสุดท้าทาย'],
    },
    black: {
      id: 'black',
      name: 'แมวดำ',
      headline: 'คุณคือแมวดำ — ช่างสังเกต มีสมาธิ และคิดเป็นระบบเหมือนนักสืบตัวน้อย',
      description: 'คุณมักมองเห็นรายละเอียดเล็ก ๆ ที่คนอื่นอาจมองข้าม เก่งเวลาได้คิดอย่างเงียบ ๆ ทีละขั้นตอน และสนุกสุด ๆ กับการไขปริศนาหรือคำถามชวนคิด',
      image: 'assets/black-cat.png',
      alt: 'มาสคอตแมวดำใส่แว่นกลมกำลังครุ่นคิดอย่างสงสัย',
      pillClass: 'pill-black',
      themeClass: 'theme-black',
      approachTags: ['ศึกษาเจาะลึกด้วยตัวเอง', 'เช็กลิสต์ทีละขั้นตอน', 'ฐานปริศนาฝึกตรรกะ'],
    },
    calico: {
      id: 'calico',
      name: 'แมวสามสี',
      headline: 'คุณคือแมวสามสี — ช่างจินตนาการ ช่างสังเกต และเต็มไปด้วยไอเดียสร้างสรรค์',
      description: 'คุณมองเห็นเรื่องราวผ่านสีสัน ลวดลาย และภาพจำ การวาดแผนผัง เชื่อมโยงเรื่องราว และทำชิ้นงานสร้างสรรค์ช่วยให้คุณเข้าใจบทเรียนใหม่ได้เร็วขึ้น',
      image: 'assets/calico-cat.png',
      alt: 'มาสคอตแมวสามสีถือสมุดบันทึกและดินสออย่างมีความสุข',
      pillClass: 'pill-calico',
      themeClass: 'theme-calico',
      approachTags: ['แผนผังเล่าเรื่องด้วยภาพ', 'จดโน้ตพร้อมวาดรูปประกอบ', 'โปรเจกต์สร้างสรรค์ขนาดเล็ก'],
    },
  };

  // คำถามบุคลิกภาพ 8 ข้อ (คะแนนเต็ม 8 และน้ำหนักรวม 11 เท่ากันทุกตัว) + คำถามลับสมอง 7 ข้อ
  var QUESTIONS = [
    {
      id: 'q1',
      type: 'personality',
      text: 'เมื่อเริ่มทำโครงงานกลุ่มใหม่ คุณมักจะรับบทบาทไหนก่อนเป็นอันดับแรก?',
      options: [
        { label: 'ปลุกพลังทีมและแชร์ไอเดียใหญ่ ๆ ออกมาเสียงดัง', traits: { orange: 1 } },
        { label: 'อ่านคำสั่งให้ละเอียดแล้ววางแผนเป็นขั้นตอนชัดเจน', traits: { black: 1 } },
        { label: 'ออกแบบหน้าตา วาดภาพประกอบ หรือทำสตอรีบอร์ด', traits: { calico: 1 } },
        { label: 'ช่วยลองทำทุกอย่างนิดละหน่อยร่วมกับเพื่อนในทีม', traits: { orange: 0.5, black: 0.5, calico: 0.5 } },
      ],
    },
    {
      id: 'q2',
      type: 'knowledge',
      text: 'เศษส่วนข้อใดมีค่าเท่ากับ 50%?',
      options: [{ label: '1 / 4' }, { label: '1 / 2' }, { label: '2 / 3' }, { label: '3 / 5' }],
      correctIndex: 1,
    },
    {
      id: 'q3',
      type: 'personality',
      text: 'เวลาเจอโจทย์วิทยาศาสตร์ที่ชวนงงในห้องเรียน อะไรช่วยให้คุณไขได้ก่อน?',
      options: [
        { label: 'ชวนเพื่อนหรือกลุ่มเล็ก ๆ คุยแลกเปลี่ยนกัน', traits: { orange: 1 } },
        { label: 'ลงมือทดลองทำจริงดูเลยทันที', traits: { orange: 0.5, black: 0.5 } },
        { label: 'อ่านคำใบ้อย่างเงียบ ๆ และจดบันทึกประเด็นสำคัญ', traits: { black: 1 } },
        { label: 'ลองวาดรูปหรือแผนผังเชื่อมโยงความคิดคร่าว ๆ', traits: { calico: 1 } },
      ],
    },
    {
      id: 'q4',
      type: 'knowledge',
      text: 'พืชใช้แก๊สชนิดใดจากอากาศในการสร้างอาหาร (กระบวนการสังเคราะห์ด้วยแสง)?',
      options: [{ label: 'ออกซิเจน' }, { label: 'คาร์บอนไดออกไซด์' }, { label: 'ฮีเลียม' }, { label: 'ไนโตรเจน' }],
      correctIndex: 1,
    },
    {
      id: 'q5',
      type: 'personality',
      text: 'ถ้าคุณทำกิจกรรมในห้องเรียนเสร็จก่อนเวลา อะไรฟังดูน่าสนุกที่สุด?',
      options: [
        { label: 'หยิบหนังสือไปอ่านเพลิน ๆ ที่มุมสงบ', traits: { black: 1 } },
        { label: 'ไปช่วยเพื่อนที่กำลังทำงานอยู่', traits: { orange: 1 } },
        { label: 'วาดการ์ตูนสั้น ๆ เกี่ยวกับสิ่งที่เพิ่งเรียนไป', traits: { calico: 1 } },
        { label: 'แต่งปริศนาสนุก ๆ เพิ่มเติมให้เพื่อนในห้องทาย', traits: { black: 0.5, calico: 0.5 } },
      ],
    },
    {
      id: 'q6',
      type: 'knowledge',
      text: 'ดาวเคราะห์ดวงใดในระบบสุริยะที่ได้รับฉายาว่า "ดาวเคราะห์สีแดง"?',
      options: [{ label: 'ดาวศุกร์' }, { label: 'ดาวพฤหัสบดี' }, { label: 'ดาวอังคาร' }, { label: 'ดาวเสาร์' }],
      correctIndex: 2,
    },
    {
      id: 'q7',
      type: 'personality',
      text: 'คุณจำคำศัพท์ใหม่ ๆ ได้ดีที่สุดด้วยวิธีไหน?',
      options: [
        { label: 'นึกเป็นภาพหรือวาดการ์ตูนตลก ๆ ข้างคำศัพท์', traits: { calico: 1 } },
        { label: 'เอาไปใช้เล่นเกมหรือพูดออกเสียงกับเพื่อน', traits: { orange: 1 } },
        { label: 'ดูรากศัพท์ ความหมาย และลองแต่งประโยคตัวอย่าง', traits: { black: 1 } },
        { label: 'แต่งเป็นคำคล้องจองสนุก ๆ แล้วทำท่าทางประกอบ', traits: { orange: 0.5, calico: 0.5 } },
      ],
    },
    {
      id: 'q8',
      type: 'knowledge',
      text: '3 / 4 เขียนเป็นร้อยละ (เปอร์เซ็นต์) ได้เท่ากับข้อใด?',
      options: [{ label: '25%' }, { label: '50%' }, { label: '75%' }, { label: '80%' }],
      correctIndex: 2,
    },
    {
      id: 'q9',
      type: 'personality',
      text: 'ถ้าคุณครูให้เลือกวิธีนำเสนอสิ่งที่เรียนมาได้ตามใจชอบ คุณจะเลือกแบบไหน?',
      options: [
        { label: 'เล่นละครสั้น เกมโชว์ตอบคำถาม หรือสาธิตสด', traits: { orange: 1 } },
        { label: 'ทำใบสรุปข้อมูลเป็นข้อ ๆ หรือไทม์ไลน์สุดเป๊ะ', traits: { black: 1 } },
        { label: 'ทำโปสเตอร์สีสวย การ์ตูนช่อง หรือเรื่องสั้น', traits: { calico: 1 } },
        { label: 'ทำคู่มือภาพประกอบพร้อมเกร็ดความรู้สนุก ๆ', traits: { black: 0.5, calico: 0.5 } },
      ],
    },
    {
      id: 'q10',
      type: 'knowledge',
      text: 'ข้อใดเป็นประโยคที่สมบูรณ์ (มีทั้งประธานและกริยาครบถ้วน)?',
      options: [
        { label: 'วิ่งไปตามทางเดินที่มีแดดอุ่น' },
        { label: 'ลูกแมวจอมขี้เซานอนขดตัวอยู่บนเก้าอี้' },
        { label: 'เพราะว่าพวกเราทำการบ้านเสร็จเร็ว' },
        { label: 'กระเป๋านักเรียนสีน้ำเงินข้างหน้าต่างบานใหญ่' },
      ],
      correctIndex: 1,
    },
    {
      id: 'q11',
      type: 'personality',
      text: 'เวลาเริ่มทำงานประดิษฐ์หรือชาเลนจ์สร้างของ คุณมักเริ่มต้นอย่างไร?',
      options: [
        { label: 'เทียบวัสดุแต่ละชิ้นก่อนว่าอันไหนเหมาะที่สุด', traits: { black: 1 } },
        { label: 'เลือกสีที่ชอบแล้วจินตนาการธีมของชิ้นงาน', traits: { calico: 1 } },
        { label: 'ลงมือทำทันทีและคอยแลกไอเดียกับเพื่อนข้าง ๆ', traits: { orange: 1 } },
        { label: 'ลองทดลองทำแบบแปลกใหม่ดูว่าผลจะเป็นอย่างไร', traits: { orange: 0.5, black: 0.5 } },
      ],
    },
    {
      id: 'q12',
      type: 'knowledge',
      text: 'มุมฉากมีขนาดกี่องศา?',
      options: [{ label: '45°' }, { label: '60°' }, { label: '90°' }, { label: '180°' }],
      correctIndex: 2,
    },
    {
      id: 'q13',
      type: 'personality',
      text: 'ถ้าเห็นเพื่อนร่วมห้องกำลังติดปัญหา คุณมักจะทำอย่างไร?',
      options: [
        { label: 'วาดรูปง่าย ๆ เพื่อช่วยอธิบายให้เห็นภาพชัดขึ้น', traits: { calico: 1 } },
        { label: 'ให้กำลังใจและชวนช่วยกันคิดไปพร้อม ๆ กัน', traits: { orange: 1 } },
        { label: 'ค่อย ๆ ไล่คำใบ้ทีละขั้นอย่างเป็นระเบียบ', traits: { black: 1 } },
        { label: 'ร่างตัวอย่างลงมือทำง่าย ๆ เพื่อลองทำไปด้วยกัน', traits: { orange: 0.5, calico: 0.5 } },
      ],
    },
    {
      id: 'q14',
      type: 'knowledge',
      text: 'อะไรเป็นสาเหตุที่ทำให้เกิดกลางวันและกลางคืนบนโลก?',
      options: [
        { label: 'ดวงจันทร์เคลื่อนที่มาบังดวงอาทิตย์' },
        { label: 'โลกหมุนรอบตัวเอง' },
        { label: 'ก้อนเมฆลอยมาบังแสงอาทิตย์' },
        { label: 'โลกโคจรรอบดวงจันทร์' },
      ],
      correctIndex: 1,
    },
    {
      id: 'q15',
      type: 'personality',
      text: 'เลือกกิจกรรมพิเศษวันศุกร์ในฝันของคุณ!',
      options: [
        { label: 'ภารกิจกล่องปริศนาลับที่ต้องไขรหัสสุดท้าทาย', traits: { black: 1 } },
        { label: 'แข่งตอบคำถามเป็นทีมพร้อมเสียงเอฟเฟกต์สุดฮา', traits: { orange: 1 } },
        { label: 'กิจกรรมวาดมาสคอตประจำตัวและแต่งเรื่องสนุก ๆ', traits: { calico: 1 } },
        { label: 'รวมมิตรสุดเซอร์ไพรส์ทั้งเกม ปริศนา และวาดรูป!', traits: { orange: 0.5, black: 0.5, calico: 0.5 } },
      ],
    },
  ];

  var SEED_RESULTS = [
    { id: 'seed-1', name: 'มายด์ ปริญญา', className: 'ป.5/1', catId: 'orange', scorePercent: 57, correctCount: 4, totalKnowledge: 7, approach: 'เกมกลุ่มลงมือทำ', completedAt: '2026-12-18T09:15:00Z' },
    { id: 'seed-2', name: 'ภีม ภัทรพล', className: 'ป.5/1', catId: 'black', scorePercent: 86, correctCount: 6, totalKnowledge: 7, approach: 'ศึกษาเจาะลึกด้วยตัวเอง', completedAt: '2026-12-18T09:22:00Z' },
    { id: 'seed-3', name: 'ฟ้าใส ณัฐชา', className: 'ป.5/2', catId: 'calico', scorePercent: 71, correctCount: 5, totalKnowledge: 7, approach: 'แผนผังเล่าเรื่องด้วยภาพ', completedAt: '2026-12-18T10:05:00Z' },
    { id: 'seed-4', name: 'นนท์ กิตติพงศ์', className: 'ป.5/2', catId: 'orange', scorePercent: 71, correctCount: 5, totalKnowledge: 7, approach: 'จับคู่คุยแลกเปลี่ยน', completedAt: '2026-12-18T10:12:00Z' },
    { id: 'seed-5', name: 'น้ำหวาน ชนิกานต์', className: 'ป.5/1', catId: 'black', scorePercent: 100, correctCount: 7, totalKnowledge: 7, approach: 'เช็กลิสต์ทีละขั้นตอน', completedAt: '2026-12-18T10:30:00Z' },
    { id: 'seed-6', name: 'เต้ ธนดล', className: 'ป.5/2', catId: 'orange', scorePercent: 57, correctCount: 4, totalKnowledge: 7, approach: 'กิจกรรมทีมสุดท้าทาย', completedAt: '2026-12-18T11:02:00Z' },
    { id: 'seed-7', name: 'แพรวา สุพิชญา', className: 'ป.5/1', catId: 'calico', scorePercent: 86, correctCount: 6, totalKnowledge: 7, approach: 'จดโน้ตพร้อมวาดรูปประกอบ', completedAt: '2026-12-18T11:18:00Z' },
  ];

  /* ------------------------------------------------------------------------
     2. การจัดการข้อมูลในเบราว์เซอร์และการคำนวณผลลัพธ์
     ------------------------------------------------------------------------ */
  var KEYS = {
    STUDENT_NAME: 'purr_student_name',
    STUDENT_CLASS: 'purr_student_class',
    ANSWERS: 'purr_quiz_answers',
    LATEST_RESULT: 'purr_latest_result_th_v1',
    ALL_RESULTS: 'purr_all_results_th_v1',
  };

  function safeGet(storage, key) {
    try { return storage.getItem(key); } catch (e) { return null; }
  }

  function safeSet(storage, key, val) {
    try { storage.setItem(key, val); } catch (e) {}
  }

  function safeRemove(storage, key) {
    try { storage.removeItem(key); } catch (e) {}
  }

  function getKnowledgeTier(percent) {
    if (percent >= 80) {
      return {
        label: 'นักคิดจอมสงสัย',
        tip: 'คำแนะนำให้กำลังใจ: พื้นฐานของคุณแน่นสุด ๆ เลย! ลองท้าทายตัวเองด้วยโจทย์ปลายเปิด หรือช่วยชวนเพื่อน ๆ คุยแลกเปลี่ยนวิธีคิดดูนะ',
      };
    }
    if (percent >= 50) {
      return {
        label: 'นักสำรวจกำลังเติบโต',
        tip: 'คำแนะนำให้กำลังใจ: คุณมีพื้นฐานที่ดีมากแล้ว! ลองจับคู่ตัวอย่างภาพจำกับกิจกรรมกลุ่มสนุก ๆ จะช่วยให้จำบทเรียนใหม่ได้แม่นยิ่งขึ้น',
      };
    }
    return {
      label: 'มือใหม่ไฟแรง',
      tip: 'คำแนะนำให้กำลังใจ: นักสำรวจคนเก่งทุกคนเริ่มต้นจากตรงนี้! ลองใช้กิจกรรมลงมือทำสั้น ๆ และคำใบ้สีสันสดใสทีละขั้น จะช่วยให้มั่นใจขึ้นไวมากเลย',
    };
  }

  function getAllResults() {
    var raw = safeGet(localStorage, KEYS.ALL_RESULTS);
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    var copy = SEED_RESULTS.slice();
    safeSet(localStorage, KEYS.ALL_RESULTS, JSON.stringify(copy));
    return copy;
  }

  function saveResult(result) {
    safeSet(sessionStorage, KEYS.LATEST_RESULT, JSON.stringify(result));
    var list = getAllResults();
    list.unshift(result);
    safeSet(localStorage, KEYS.ALL_RESULTS, JSON.stringify(list));
  }

  function getLatestResult() {
    var raw = safeGet(sessionStorage, KEYS.LATEST_RESULT);
    if (raw) {
      try { return JSON.parse(raw); } catch (e) {}
    }
    var list = getAllResults();
    return list.length > 0 ? list[0] : null;
  }

  function computeResult(answers) {
    var traits = { orange: 0, black: 0, calico: 0 };
    var correctCount = 0;
    var totalKnowledge = 0;

    QUESTIONS.forEach(function (q, idx) {
      var picked = answers[idx];
      if (q.type === 'knowledge') {
        totalKnowledge += 1;
        if (picked === q.correctIndex) correctCount += 1;
      } else if (typeof picked === 'number' && q.options[picked] && q.options[picked].traits) {
        Object.keys(q.options[picked].traits).forEach(function (cat) {
          traits[cat] += q.options[picked].traits[cat];
        });
      }
    });

    var winningCat = 'orange';
    var best = -1;
    ['orange', 'black', 'calico'].forEach(function (cat) {
      if (traits[cat] > best) {
        best = traits[cat];
        winningCat = cat;
      }
    });

    var scorePercent = totalKnowledge > 0 ? Math.round((correctCount / totalKnowledge) * 100) : 0;
    var profile = CAT_PROFILES[winningCat];
    var tier = getKnowledgeTier(scorePercent);

    return {
      id: 'res-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      name: (safeGet(sessionStorage, KEYS.STUDENT_NAME) || '').trim() || 'นักเรียนไม่ระบุชื่อ',
      className: (safeGet(sessionStorage, KEYS.STUDENT_CLASS) || '').trim() || 'ไม่ระบุชั้นเรียน',
      catId: winningCat,
      scorePercent: scorePercent,
      correctCount: correctCount,
      totalKnowledge: totalKnowledge,
      tierLabel: tier.label,
      tip: tier.tip,
      approach: profile.approachTags[correctCount % profile.approachTags.length],
      completedAt: new Date().toISOString(),
    };
  }

  function resultsToCsv(results) {
    var header = ['ชื่อนักเรียน', 'ชั้นเรียน', 'บุคลิกน้องแมว', 'คะแนนความรู้ (%)', 'ตอบถูก / ทั้งหมด', 'แนวทางการสอนที่แนะนำ', 'เวลาที่ทำเสร็จ'];
    function esc(v) {
      return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    }
    var lines = results.map(function (r) {
      var catName = CAT_PROFILES[r.catId] ? CAT_PROFILES[r.catId].name : r.catId;
      return [
        esc(r.name),
        esc(r.className),
        esc(catName),
        esc(r.scorePercent),
        esc((r.correctCount != null ? r.correctCount : '') + ' / ' + (r.totalKnowledge != null ? r.totalKnowledge : 7)),
        esc(r.approach),
        esc(r.completedAt),
      ].join(',');
    });
    return '\uFEFF' + [header.map(esc).join(',')].concat(lines).join('\n');
  }

  /* ------------------------------------------------------------------------
     3. ฟังก์ชันเริ่มต้นของแต่ละหน้า
     ------------------------------------------------------------------------ */
  function initWelcomePage() {
    var form = document.getElementById('start-quiz-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('student-name');
      var classInput = document.getElementById('student-class');
      safeSet(sessionStorage, KEYS.STUDENT_NAME, nameInput ? nameInput.value.trim() : '');
      safeSet(sessionStorage, KEYS.STUDENT_CLASS, classInput ? classInput.value.trim() : '');
      safeRemove(sessionStorage, KEYS.ANSWERS);
      window.location.href = 'quiz.html';
    });
  }

  function initQuizPage() {
    var cardEl = document.getElementById('question-card');
    var optionsList = document.getElementById('options-list');
    var questionText = document.getElementById('question-text');
    var typeBadge = document.getElementById('question-type-badge');
    var counterEl = document.getElementById('question-counter');
    var progressBar = document.getElementById('progress-bar');
    var progressFill = document.getElementById('progress-fill');
    var validationMsg = document.getElementById('validation-msg');
    var prevBtn = document.getElementById('prev-btn');
    var nextBtn = document.getElementById('next-btn');
    var nextLabel = document.getElementById('next-label');

    var TOTAL = QUESTIONS.length;
    var LETTERS = ['ก', 'ข', 'ค', 'ง'];
    var currentIdx = 0;

    var saved = [];
    try {
      var raw = safeGet(sessionStorage, KEYS.ANSWERS);
      if (raw) saved = JSON.parse(raw);
    } catch (e) {}

    var answers = Array.isArray(saved) && saved.length === TOTAL
      ? saved
      : new Array(TOTAL).fill(null);

    function updateOptionStates(selectedIdx) {
      var btns = optionsList.querySelectorAll('.option-card');
      btns.forEach(function (btn, i) {
        var isSelected = i === selectedIdx;
        btn.classList.toggle('is-selected', isSelected);
        btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
        btn.setAttribute('tabindex', isSelected || (selectedIdx === null && i === 0) ? '0' : '-1');
      });
    }

    function selectOption(idx, moveFocus) {
      answers[currentIdx] = idx;
      safeSet(sessionStorage, KEYS.ANSWERS, JSON.stringify(answers));
      validationMsg.hidden = true;
      updateOptionStates(idx);
      if (moveFocus) {
        var btns = optionsList.querySelectorAll('.option-card');
        if (btns[idx]) btns[idx].focus();
      }
    }

    function renderQuestion() {
      var q = QUESTIONS[currentIdx];
      var num = currentIdx + 1;
      var pct = ((num / TOTAL) * 100).toFixed(2) + '%';

      counterEl.textContent = 'ข้อที่ ' + num + ' / ' + TOTAL;
      progressBar.setAttribute('aria-valuenow', String(num));
      progressBar.setAttribute('aria-valuemax', String(TOTAL));
      progressFill.style.width = pct;

      if (q.type === 'knowledge') {
        typeBadge.textContent = 'คำถามลับสมอง';
        typeBadge.className = 'pill pill-primary';
      } else {
        typeBadge.textContent = 'คำใบ้บุคลิกภาพ';
        typeBadge.className = 'pill pill-orange';
      }

      questionText.textContent = q.text;
      validationMsg.hidden = true;
      optionsList.innerHTML = '';

      q.options.forEach(function (opt, i) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-card';
        btn.setAttribute('role', 'radio');
        btn.setAttribute('data-option-index', String(i));

        var letter = document.createElement('span');
        letter.className = 'option-letter';
        letter.textContent = LETTERS[i] || String(i + 1);

        var label = document.createElement('span');
        label.className = 'option-label';
        label.textContent = opt.label;

        btn.appendChild(letter);
        btn.appendChild(label);

        btn.addEventListener('click', function () {
          selectOption(i, false);
        });

        btn.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
            e.preventDefault();
            selectOption((i + 1) % q.options.length, true);
          } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            selectOption((i - 1 + q.options.length) % q.options.length, true);
          }
        });

        optionsList.appendChild(btn);
      });

      updateOptionStates(answers[currentIdx]);
      prevBtn.disabled = currentIdx === 0;
      nextLabel.textContent = currentIdx === TOTAL - 1 ? 'ดูผลลัพธ์น้องแมวของฉัน' : 'ถัดไป';

      cardEl.classList.remove('animate-enter');
      void cardEl.offsetWidth;
      cardEl.classList.add('animate-enter');
    }

    prevBtn.addEventListener('click', function () {
      if (currentIdx > 0) {
        currentIdx -= 1;
        renderQuestion();
      }
    });

    nextBtn.addEventListener('click', function () {
      if (answers[currentIdx] === null || answers[currentIdx] === undefined) {
        validationMsg.hidden = false;
        var first = optionsList.querySelector('.option-card');
        if (first) first.focus();
        return;
      }
      if (currentIdx >= TOTAL - 1) {
        saveResult(computeResult(answers));
        window.location.href = 'result.html';
        return;
      }
      currentIdx += 1;
      renderQuestion();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && document.activeElement && document.activeElement.classList.contains('option-card')) {
        e.preventDefault();
        nextBtn.click();
      }
    });

    renderQuestion();
  }

  function initResultPage() {
    var result = getLatestResult();
    if (!result) {
      window.location.href = 'index.html';
      return;
    }

    var profile = CAT_PROFILES[result.catId] || CAT_PROFILES.orange;
    var tier = result.tierLabel
      ? { label: result.tierLabel, tip: result.tip }
      : getKnowledgeTier(result.scorePercent);

    document.getElementById('mascot-frame').className = 'mascot-frame ' + profile.themeClass;
    var img = document.getElementById('mascot-img');
    img.src = profile.image;
    img.alt = profile.alt;

    document.getElementById('personality-badge').className = 'pill pill-md ' + profile.pillClass;

    var meta = [];
    if (result.name) meta.push(result.name);
    if (result.className && result.className !== 'ไม่ระบุชั้นเรียน' && result.className !== 'Unassigned') {
      meta.push(result.className);
    }
    document.getElementById('student-meta').textContent = meta.join(' · ');

    document.getElementById('result-headline').textContent = profile.headline;
    document.getElementById('result-description').textContent = profile.description;
    document.getElementById('score-percent').textContent = result.scorePercent + '%';
    document.getElementById('tier-badge').textContent = tier.label;

    var bar = document.getElementById('score-bar');
    bar.setAttribute('aria-valuenow', String(result.scorePercent));
    bar.setAttribute('aria-label', 'ระดับความรู้พื้นฐาน ' + result.scorePercent + ' เปอร์เซ็นต์');
    requestAnimationFrame(function () {
      document.getElementById('score-fill').style.width = result.scorePercent + '%';
    });

    if (typeof result.correctCount === 'number' && typeof result.totalKnowledge === 'number') {
      document.getElementById('score-detail').textContent =
        'ตอบคำถามลับสมองถูกต้อง ' + result.correctCount + ' จาก ' + result.totalKnowledge + ' ข้อ';
    }
    document.getElementById('score-tip').textContent = tier.tip;
    document.getElementById('approach-tag').textContent = result.approach || profile.approachTags[0];

    var shareBtn = document.getElementById('share-btn');
    var shareLabel = document.getElementById('share-label');
    var shareText =
      (result.name || 'ฉัน') + ' ได้บุคลิก "' + profile.name +
      '" จากแบบทดสอบ Purrsonality ด้วยระดับความรู้พื้นฐาน ' + result.scorePercent + '% (' +
      tier.label + ')! แนวทางการเรียนที่แนะนำ: ' + (result.approach || profile.approachTags[0]);

    function flashLabel(msg) {
      shareLabel.textContent = msg;
      setTimeout(function () {
        shareLabel.textContent = 'คัดลอก / แชร์ผลลัพธ์';
      }, 2200);
    }

    shareBtn.addEventListener('click', function () {
      if (navigator.share) {
        navigator.share({ title: 'ผลลัพธ์น้องแมว Purrsonality ของฉัน', text: shareText })
          .then(function () { flashLabel('แชร์สำเร็จ!'); })
          .catch(function () {});
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareText)
          .then(function () { flashLabel('คัดลอกแล้ว!'); })
          .catch(function () { flashLabel('บันทึกในแดชบอร์ดแล้ว!'); });
      } else {
        flashLabel('บันทึกในแดชบอร์ดแล้ว!');
      }
    });

    document.getElementById('print-btn').addEventListener('click', function () {
      window.print();
    });
  }

  function initTeacherPage() {
    var allResults = getAllResults();
    var searchInput = document.getElementById('student-search');
    var rowsBody = document.getElementById('student-rows');
    var emptyState = document.getElementById('empty-state');

    function renderMetrics(results) {
      var total = results.length;
      document.getElementById('stat-total').textContent = String(total);

      var classes = {};
      var scoreSum = 0;
      var counts = { orange: 0, black: 0, calico: 0 };

      results.forEach(function (r) {
        if (r.className && r.className !== 'ไม่ระบุชั้นเรียน' && r.className !== 'Unassigned') {
          classes[r.className] = true;
        }
        scoreSum += Number(r.scorePercent) || 0;
        if (Object.prototype.hasOwnProperty.call(counts, r.catId)) counts[r.catId] += 1;
      });

      var classList = Object.keys(classes).sort();
      document.getElementById('stat-classes').textContent =
        classList.length > 0 ? classList.join(' · ') : 'ยังไม่มีข้อมูลชั้นเรียน';

      var avg = total > 0 ? Math.round(scoreSum / total) : 0;
      document.getElementById('stat-avg').textContent = avg + '%';
      document.getElementById('stat-avg-bar').style.width = avg + '%';

      var ariaParts = [];
      ['orange', 'black', 'calico'].forEach(function (catId) {
        var count = counts[catId];
        var pct = total > 0 ? Math.round((count / total) * 100) : 0;
        var barHeight = count > 0 ? Math.max(Math.round(pct * 0.68), 6) : 0;
        document.getElementById('bar-' + catId).style.height = barHeight + '%';
        document.getElementById('pct-' + catId).textContent = pct + '%';
        var label = CAT_PROFILES[catId].name + ': ' + count + ' คน (' + pct + '%)';
        document.getElementById('bar-wrap-' + catId).setAttribute('title', label);
        ariaParts.push(label);
      });
      document.getElementById('chart-container').setAttribute('aria-label', 'สัดส่วนบุคลิกน้องแมว: ' + ariaParts.join(', '));
    }

    function renderTable(results) {
      var q = (searchInput.value || '').toLowerCase().trim();
      var filtered = results.filter(function (r) {
        if (!q) return true;
        var catName = CAT_PROFILES[r.catId] ? CAT_PROFILES[r.catId].name : r.catId;
        var hay = [r.name, r.className, catName, r.approach, r.scorePercent + '%'].join(' ').toLowerCase();
        return hay.indexOf(q) !== -1;
      });

      rowsBody.innerHTML = '';
      emptyState.hidden = filtered.length > 0;

      filtered.forEach(function (r) {
        var profile = CAT_PROFILES[r.catId] || CAT_PROFILES.orange;
        var tr = document.createElement('tr');

        var tdName = document.createElement('td');
        tdName.textContent = r.name || 'นักเรียนไม่ระบุชื่อ';

        var tdClass = document.createElement('td');
        tdClass.className = 'text-muted';
        tdClass.textContent = r.className || 'ไม่ระบุชั้นเรียน';

        var tdCat = document.createElement('td');
        var catPill = document.createElement('span');
        catPill.className = 'pill ' + profile.pillClass;
        var img = document.createElement('img');
        img.src = profile.image;
        img.alt = '';
        img.className = 'table-avatar';
        var catText = document.createElement('span');
        catText.textContent = profile.name;
        catPill.appendChild(img);
        catPill.appendChild(catText);
        tdCat.appendChild(catPill);

        var tdScore = document.createElement('td');
        tdScore.className = 'mono-text tabular-nums';
        tdScore.textContent = (r.scorePercent != null ? r.scorePercent : 0) + '%';

        var tdApproach = document.createElement('td');
        var approachPill = document.createElement('span');
        approachPill.className = 'pill pill-primary';
        approachPill.textContent = r.approach || profile.approachTags[0];
        tdApproach.appendChild(approachPill);

        tr.appendChild(tdName);
        tr.appendChild(tdClass);
        tr.appendChild(tdCat);
        tr.appendChild(tdScore);
        tr.appendChild(tdApproach);
        rowsBody.appendChild(tr);
      });
    }

    function renderAll() {
      renderMetrics(allResults);
      renderTable(allResults);
    }

    searchInput.addEventListener('input', function () {
      renderTable(allResults);
    });

    document.getElementById('export-csv-btn').addEventListener('click', function () {
      var csv = resultsToCsv(allResults);
      var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'purrsonality-student-results.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });

    document.getElementById('reset-demo-btn').addEventListener('click', function () {
      allResults = SEED_RESULTS.slice();
      safeSet(localStorage, KEYS.ALL_RESULTS, JSON.stringify(allResults));
      renderAll();
    });

    document.getElementById('clear-data-btn').addEventListener('click', function () {
      if (window.confirm('ต้องการล้างข้อมูลผลการทำแบบทดสอบทั้งหมดที่บันทึกไว้ในเบราว์เซอร์นี้หรือไม่?')) {
        allResults = [];
        safeSet(localStorage, KEYS.ALL_RESULTS, JSON.stringify([]));
        safeRemove(sessionStorage, KEYS.LATEST_RESULT);
        renderAll();
      }
    });

    renderAll();
  }

  /* ------------------------------------------------------------------------
     4. เริ่มทำงานอัตโนมัติตามค่า <body data-page="...">
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    var page = document.body.getAttribute('data-page');
    if (page === 'welcome') initWelcomePage();
    else if (page === 'quiz') initQuizPage();
    else if (page === 'result') initResultPage();
    else if (page === 'teacher') initTeacherPage();
  });

  window.PURR_APP = {
    CAT_PROFILES: CAT_PROFILES,
    QUESTIONS: QUESTIONS,
    SEED_RESULTS: SEED_RESULTS,
    getKnowledgeTier: getKnowledgeTier,
    computeResult: computeResult,
    resultsToCsv: resultsToCsv,
  };
})();
